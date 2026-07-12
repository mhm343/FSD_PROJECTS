const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const habitController = require('../controllers/habitController');

router.get('/', authMiddleware.requireAuth, habitController.listHabits);
router.post('/', authMiddleware.requireAuth, habitController.createHabit);
router.put('/:id', authMiddleware.requireAuth, habitController.updateHabit);
router.delete('/:id', authMiddleware.requireAuth, habitController.deleteHabit);

module.exports = router;

