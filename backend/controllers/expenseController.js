const Expense = require('../models/Expense');

// GET all expenses for the logged-in user
exports.getExpenses = async (req, res) => {
  try {
    const { month, year } = req.query;
    let query = { user: req.user._id };

    if (month && year) {
      const startOfMonth = new Date(year, month - 1, 1);
      const endOfMonth = new Date(year, month, 0, 23, 59, 59);
      query.date = { $gte: startOfMonth, $lte: endOfMonth };
    }

    const expenses = await Expense.find(query).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST a new expense
exports.addExpense = async (req, res) => {
  const expense = new Expense({
    ...req.body,
    user: req.user._id
  });

  try {
    const newExpense = await expense.save();
    res.status(201).json(newExpense);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE an expense
exports.updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json(expense);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE an expense
exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET financial stats using aggregation
exports.getStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const now = new Date();
    
    // Support custom month and year filtering
    const queryMonth = req.query.month ? parseInt(req.query.month) - 1 : now.getMonth();
    const queryYear = req.query.year ? parseInt(req.query.year) : now.getFullYear();

    const startOfMonth = new Date(queryYear, queryMonth, 1);
    const endOfMonth = new Date(queryYear, queryMonth + 1, 0, 23, 59, 59);
    const startOfYear = new Date(queryYear, 0, 1);

    const stats = await Expense.aggregate([
      { $match: { user: userId } },
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: "$type",
                total: { $sum: "$amount" }
              }
            }
          ],
          monthly: [
            { $match: { date: { $gte: startOfMonth, $lte: endOfMonth } } },
            {
              $group: {
                _id: "$type",
                total: { $sum: "$amount" }
              }
            }
          ],
          yearly: [
            { $match: { date: { $gte: startOfYear } } },
            {
              $group: {
                _id: "$type",
                total: { $sum: "$amount" }
              }
            }
          ],
          monthlyByDay: [
            { $match: { date: { $gte: startOfMonth, $lte: endOfMonth }, type: 'expense' } },
            {
              $group: {
                _id: { $dayOfMonth: "$date" },
                amount: { $sum: "$amount" }
              }
            },
            { $sort: { "_id": 1 } }
          ],
          categorySplit: [
            { $match: { type: 'expense' } },
            {
              $group: {
                _id: "$category",
                amount: { $sum: "$amount" }
              }
            }
          ]
        }
      }
    ]);

    const result = stats[0];
    
    const getVal = (arr, type) => arr.find(i => i._id === type)?.total || 0;

    const totalIncome = getVal(result.totals, 'income');
    const totalExpense = getVal(result.totals, 'expense');
    
    res.json({
      totalBalance: totalIncome - totalExpense,
      totalIncome: totalIncome,
      totalSpent: totalExpense,
      monthlySpent: getVal(result.monthly, 'expense'),
      monthlyIncome: getVal(result.monthly, 'income'),
      yearlySpent: getVal(result.yearly, 'expense'),
      monthlyByDay: result.monthlyByDay,
      categorySplit: result.categorySplit
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
