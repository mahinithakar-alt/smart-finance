const express = require('express');
const router = express.Router();
const budgetController = require('../controllers/budgetController');
const { protect } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');

router.use(protect);

router.get('/', asyncHandler(budgetController.getBudgets));
router.get('/spending', asyncHandler(budgetController.getSpending));
router.post('/', asyncHandler(budgetController.createBudget));
router.put('/:id', asyncHandler(budgetController.updateBudget));
router.delete('/:id', asyncHandler(budgetController.deleteBudget));

module.exports = router;
