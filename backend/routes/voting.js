const express = require('express');
const Candidate = require('../models/Candidate');
const router = express.Router();

router.get('/candidates', async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ candidateId: 1 });
    res.json(candidates);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
