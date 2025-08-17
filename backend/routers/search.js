const express = require('express');
const Result = require('../models/Schema');
const resultQueue = require('../queues/resultQueue');
const router = express.Router();

router.get('/result', async (req, res) => {
  //console.log('👉 Incoming request:', req.query.roll); // <-- Add this

  const roll = req.query.roll;
  if (!roll) {
    return res.status(400).json({ error: "RollNumber Required" });
  }

  try {
    const job = await resultQueue.add({roll});

    job.finished()
    .then(result =>res.json(result))
    .catch( err=>res.status(500).json({error:err.message}));
  } catch (error) {
    return res.status(401).json(error);
  }
});

router.get('/test', (req, res) => {
  res.send('Router is working');
});

module.exports = router;
