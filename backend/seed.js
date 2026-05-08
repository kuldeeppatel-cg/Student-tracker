const mongoose = require('mongoose');
const Student = require('./models/Student');
require('dotenv').config();

const students = [
  {
    name: "John Doe",
    youtubeUrl: "https://www.youtube.com/@CodingWithLewis",
    leetcodeUrl: "https://leetcode.com/u/user7725v/",
    linkedinUrl: "https://twitter.com/elonmusk", // Using twitter for test
    stats: {
      leetcodeSolved: 120,
      leetcodeSubmissions: 450,
      lastVideoTitle: "How to code 10x faster",
      lastVideoDate: "2 days ago",
      lastPostDate: "1 hour ago",
      status: "Success"
    }
  },
  {
    name: "Jane Smith",
    youtubeUrl: "https://www.youtube.com/@Fireship",
    leetcodeUrl: "https://leetcode.com/u/jane_dev/",
    linkedinUrl: "https://www.linkedin.com/in/williamhgates",
    stats: {
      leetcodeSolved: 450,
      leetcodeSubmissions: 1200,
      lastVideoTitle: "React 19 is here",
      lastVideoDate: "1 week ago",
      lastPostDate: "Yesterday",
      status: "Success"
    }
  }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/student-tracker')
  .then(async () => {
    console.log('Seed: Connected to MongoDB');
    await Student.deleteMany({});
    await Student.insertMany(students);
    console.log('Seed: Data inserted successfully');
    process.exit();
  })
  .catch(err => {
    console.error('Seed: Error', err);
    process.exit(1);
  });
