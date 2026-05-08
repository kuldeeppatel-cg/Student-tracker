require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const cron = require('node-cron');
const Student = require('./models/Student');
const { runScraper } = require('./services/scraper');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/student-tracker';
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Change Stream Logic
const db = mongoose.connection;
db.once('open', () => {
  console.log('👀 Watching MongoDB Change Streams...');
  const studentChangeStream = Student.watch();

  studentChangeStream.on('change', (change) => {
    console.log('🔄 DB Change Detected:', change.operationType);
    if (change.operationType === 'update' || change.operationType === 'insert' || change.operationType === 'replace') {
      const studentId = change.documentKey._id;
      Student.findById(studentId).then(student => {
        io.emit('studentUpdate', student);
      });
    }
  });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('🔌 Client connected:', socket.id);
  
  // Send initial data
  Student.find().then(students => {
    socket.emit('initialData', students);
  });

  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected');
  });
});

// Scraper Cron Job (Every 30 minutes)
cron.schedule('*/30 * * * *', async () => {
  console.log('🚀 Starting Scheduled Scrape...');
  const students = await Student.find();
  for (const student of students) {
    console.log(`🔍 Scraping for: ${student.name}`);
    const stats = await runScraper(student);
    await Student.findByIdAndUpdate(student._id, {
      stats,
      lastUpdated: new Date()
    });
  }
  console.log('✅ Scheduled Scrape Completed.');
});

// API Routes
app.get('/api/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.post('/api/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Manual trigger for testing
app.get('/api/scrape-now', async (req, res) => {
  res.json({ message: 'Scraper started in background' });
  const students = await Student.find();
  for (const student of students) {
    const stats = await runScraper(student);
    await Student.findByIdAndUpdate(student._id, {
      stats,
      lastUpdated: new Date()
    });
  }
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
