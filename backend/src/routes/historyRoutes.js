const express = require('express');
const router = express.Router();
const { getHistory, saveHistory, deleteHistory } = require('../controllers/historyController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getHistory).post(protect, saveHistory);
router.route('/:id').delete(protect, deleteHistory);

module.exports = router;
