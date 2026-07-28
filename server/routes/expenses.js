const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const expenseController = require('../controllers/expenseController');
const { protect } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads/')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

router.use(protect);

router.get('/', asyncHandler(expenseController.getExpenses));
router.post('/', upload.single('receipt'), asyncHandler(expenseController.createExpense));
router.put('/:id', upload.single('receipt'), asyncHandler(expenseController.updateExpense));
router.delete('/:id', asyncHandler(expenseController.deleteExpense));

module.exports = router;
