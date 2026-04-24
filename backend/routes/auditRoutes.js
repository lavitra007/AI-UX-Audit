const express = require('express')
const router = express.Router()
const Audit = require('../models/Audit')

router.post('/save', async (req, res) => {
  try {
    const audit = await Audit.create(req.body)
    res.json(audit)
  } catch (error) {
    res.status(500).json({ message: 'Error saving audit' })
  }
})

router.get('/history', async (req, res) => {
  try {
    const audits = await Audit.find().sort({ createdAt: -1 })
    res.json(audits)
  } catch (error) {
    res.status(500).json({ message: 'Error fetching audits' })
  }
})

module.exports = router