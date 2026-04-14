const express = require('express');
const router = express.Router();
const { handleAnalysis } = require('../controllers/analysisController');

router.post('/', handleAnalysis);

module.exports = router;
