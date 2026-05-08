const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  youtubeUrl: { type: String, required: true },
  leetcodeUrl: { type: String, required: true },
  linkedinUrl: { type: String, required: true },
  stats: {
    leetcodeSolved: { type: Number, default: 0 },
    leetcodeSubmissions: { type: Number, default: 0 },
    lastVideoTitle: { type: String, default: 'N/A' },
    lastVideoDate: { type: String, default: 'N/A' },
    lastPostDate: { type: String, default: 'N/A' },
    status: { type: String, default: 'Success' } // 'Success' or 'Error'
  },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', StudentSchema);
