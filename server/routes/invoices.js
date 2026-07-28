const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoiceController');
const { protect } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');

router.use(protect);

router.get('/', asyncHandler(invoiceController.getInvoices));
router.get('/:id', asyncHandler(invoiceController.getInvoiceById));
router.post('/', asyncHandler(invoiceController.createInvoice));
router.patch('/:id/mark-paid', asyncHandler(invoiceController.markPaid));
router.delete('/:id', asyncHandler(invoiceController.deleteInvoice));

module.exports = router;
