const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const waterController = require('../controllers/waterController');

router.get('/', authMiddleware.requireAuth, waterController.listWater);
router.post('/', authMiddleware.requireAuth, waterController.createWater);
router.put('/:id', authMiddleware.requireAuth, waterController.updateWater);
router.delete('/:id', authMiddleware.requireAuth, waterController.deleteWater);

module.exports = router;

