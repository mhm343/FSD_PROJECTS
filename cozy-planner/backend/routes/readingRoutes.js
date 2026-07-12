const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const readingController = require('../controllers/readingController');

router.get('/', authMiddleware.requireAuth, readingController.listReadings);
router.post('/', authMiddleware.requireAuth, readingController.createReading);
router.put('/:id', authMiddleware.requireAuth, readingController.updateReading);
router.delete('/:id', authMiddleware.requireAuth, readingController.deleteReading);

module.exports = router;

