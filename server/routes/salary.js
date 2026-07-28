const express = require('express');
const router = express.Router();
const salaryController = require('../controllers/salaryController');
const { protect } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');

router.use(protect);

router.get('/', asyncHandler(salaryController.getSalaries));
router.post('/', asyncHandler(salaryController.createSalary));
router.put('/:id', asyncHandler(salaryController.updateSalary));
router.patch('/:id/mark-paid', asyncHandler(salaryController.markPaid));
router.delete('/:id', asyncHandler(salaryController.deleteSalary));

module.exports = router;
