

const Expenses = require("../models/expense");

const createExpense = async (req, res) => {
  try {
    console.log(" Request body:", req.body);
    console.log(" File:", req.file);
    console.log(" User (from token):", req.user);

    const { username, foodName, quantity, price, location, date } = req.body;

    //  Ensure user is attached (if using token)
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "User authentication required" });
    }

    // Create new expense
    const newExpense = new Expenses({
      userId: req.user.id, // must exist in model
      username,
      foodName,
      quantity,
      price,
      location,
      date,
      image: req.file ? req.file.filename : null,
    });

    await newExpense.save();

    res.status(201).json({
      success: true,
      message: "Expense created successfully!",
      expense: newExpense,
    });
  } catch (error) {
    console.error(" Create expense error details:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to create expense", error });
  }
};





const getAllExpenses = async (req, res) => {
  try {
    console.log("Fetch expenses called");

    // ✅ 1. Get user ID from token
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // ✅ 2. Basic pagination setup
    const page = parseInt(req.query.pageNumber) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    // ✅ 3. Filter to only this user's expenses
  
const filter = { userId: userId }; 

    // (Optional) additional column filters if you want
    const columnFilter = req.body || {};
    if (columnFilter.date) {
      const start = new Date(columnFilter.date);
      const end = new Date(start);
      end.setDate(end.getDate() + 1);
      filter.date = { $gte: start, $lt: end };
    }

    // ✅ 4. Fetch from DB
    const count = await Expenses.countDocuments(filter);
    const expenses = await Expenses.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // ✅ 5. Send back paginated user-only data
    res.json({
      page,
      totalPages: Math.ceil(count / limit),
      totalRecords: count,
      expenses,
    });
  } catch (error) {
    console.error("Fetch error details:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch expenses",
      error: error.message,
    });
  }
};


const updateExpense = async (req, res) => {
  try {
    console.log(" Update request received:", req.params.id);
    console.log("Body:", req.body);
    console.log(" File:", req.file);

    const { username, foodName, quantity, price, location, date } = req.body;

    //  Fetch the existing expense first
    const expense = await Expenses.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    // Update fields
    expense.username = username || expense.username;
    expense.foodName = foodName || expense.foodName;
    expense.quantity = quantity || expense.quantity;
    expense.price = price || expense.price;
    expense.location = location || expense.location;
    expense.date = date || expense.date;

    //  Ensure userId remains intact (don’t lose it)
    if (req.user && req.user.id) {
      expense.userId = req.user.id;
    }

    //  Update image only if a new one is uploaded
    if (req.file) {
      expense.image = req.file.filename;
    }

    await expense.save();

    res.json({
      success: true,
      message: "Expense updated successfully",
      expense,
    });
  } catch (error) {
    console.error(" Update error details:", error);
    res.status(500).json({ message: "Error updating expense" });
  }
};

// ================================
// Delete Expense
// ================================
const deleteExpense = async (req, res) => {
  try {
    console.log(" Deleting expense with ID:", req.params.id);

    const deleted = await Expenses.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: " Expense deleted successfully", deleted });
  } catch (error) {
    console.error(" Delete error details:", error);
    res.status(500).json({ message: "Error deleting expense", error });
  }
};

module.exports = {
  createExpense,
  getAllExpenses,
  updateExpense,
  deleteExpense,
};
