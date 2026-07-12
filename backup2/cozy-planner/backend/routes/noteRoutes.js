const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const noteController = require('../controllers/noteController');

router.get('/', authMiddleware.requireAuth, noteController.listNotes);
router.post('/', authMiddleware.requireAuth, noteController.createNote);
router.put('/:id', authMiddleware.requireAuth, noteController.updateNote);
router.delete('/:id', authMiddleware.requireAuth, noteController.deleteNote);

module.exports = router;

