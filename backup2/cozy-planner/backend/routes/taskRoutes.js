const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const taskController = require('../controllers/taskController');

router.get('/', authMiddleware.requireAuth, taskController.listTasks);
router.post('/', authMiddleware.requireAuth, taskController.createTask);
router.put('/:id', authMiddleware.requireAuth, taskController.updateTask);
router.delete('/:id', authMiddleware.requireAuth, taskController.deleteTask);

module.exports = router;

