const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const moodController = require('../controllers/moodController');

router.get('/', authMiddleware.requireAuth, moodController.listMoods);
router.post('/', authMiddleware.requireAuth, moodController.createMood);
router.put('/:id', authMiddleware.requireAuth, moodController.updateMood);
router.delete('/:id', authMiddleware.requireAuth, moodController.deleteMood);

module.exports = router;

