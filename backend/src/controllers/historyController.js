const localDB = require('../services/localDB');

// @desc    Get user's analysis history
// @route   GET /api/history
// @access  Private
const getHistory = async (req, res, next) => {
  try {
    const history = await localDB.getHistoryByUserId(req.user._id);
    res.status(200).json(history);
  } catch (error) {
    next(error);
  }
};

// @desc    Save an analysis to history
// @route   POST /api/history
// @access  Private
const saveHistory = async (req, res, next) => {
  try {
    const {
      foodName,
      healthProfile,
      nutrition,
      score,
      category,
      warnings,
      alternatives,
      decision,
      reason
    } = req.body;

    if (!foodName || !healthProfile || score === undefined) {
      res.status(400);
      throw new Error('Please provide all required analysis fields');
    }

    const newRecord = await localDB.saveHistory({
      user: req.user._id,
      foodName,
      healthProfile,
      nutrition,
      score,
      category,
      warnings,
      alternatives,
      decision,
      reason
    });

    res.status(201).json(newRecord);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a history record
// @route   DELETE /api/history/:id
// @access  Private
const deleteHistory = async (req, res, next) => {
  try {
    const record = await localDB.findHistoryById(req.params.id);

    if (!record) {
      res.status(404);
      throw new Error('History record not found');
    }

    // Make sure the logged in user matches the history user
    if (record.user !== req.user._id) {
      res.status(401);
      throw new Error('User not authorized to delete this record');
    }

    const deleted = await localDB.deleteHistory(req.params.id, req.user._id);

    if (deleted) {
      res.status(200).json({ id: req.params.id, message: 'Record deleted successfully' });
    } else {
       res.status(400).json({ message: 'Delete failed' });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHistory,
  saveHistory,
  deleteHistory
};
