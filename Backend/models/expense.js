

const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true, 
  },
  username: String,
  foodName: String,
  quantity: Number,
  price: Number,
  location: String,
  date: Date,
  image: String,
});

module.exports = mongoose.model("Expense", expenseSchema);
