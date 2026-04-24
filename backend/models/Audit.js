const mongoose = require('mongoose')

const auditSchema = new mongoose.Schema({
  userId: String,
  website: String,
  score: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

module.exports = mongoose.model('Audit', auditSchema)