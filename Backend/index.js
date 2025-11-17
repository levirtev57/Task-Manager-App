

// ====== server.js ======
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const useRouter = require("../Backend/router/UserRouter");
const Expense = require("./router/expenseRouter");

const app = express();
const PORT = 5000;

// ✅ Ensure "uploads" folder exists
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
  console.log("📁 'uploads' folder created automatically");
}

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ✅ MongoDB connection
mongoose
  .connect("mongodb://localhost:27017/User")
  .then(() => console.log("✅ MongoDB connected..."))
  .catch((err) => console.error("MongoDB connection error:", err));

// ✅ Routes
app.use("/api/user", useRouter);
app.use("/api/expense", Expense);

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
