const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const auth = require('../middleware/auth');

// GET all expenses
router.get('/', auth, expenseController.getExpenses);

// POST a new expense
router.post('/', auth, expenseController.addExpense);

// UPDATE an expense
router.put('/:id', auth, expenseController.updateExpense);

// DELETE an expense
router.delete('/:id', auth, expenseController.deleteExpense);

// GET financial stats
router.get('/stats', auth, expenseController.getStats);

module.exports = router;
