const express = require('express');
const router = express.Router();
const incomeController = require('../controllers/incomeController');
const { protect } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');

router.use(protect);

router.get('/', asyncHandler(incomeController.getIncome));
router.post('/', asyncHandler(incomeController.createIncome));
router.put('/:id', asyncHandler(incomeController.updateIncome));
router.delete('/:id', asyncHandler(incomeController.deleteIncome));

module.exports = router;
