const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const authenticateToken = require("../middleware/userMiddleware");
const {
  createExpense,
  getAllExpenses,
  updateExpense,
  deleteExpense,
} = require("../controllers/expensecontroller");

// ✅ Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(
      null,
      file.fieldname + "-" + Date.now() + path.extname(file.originalname)
    );
  },
});

const upload = multer({ storage });

//  Create expense (with image)
router.post("/expcreate", authenticateToken, upload.single("image"), createExpense);

//  Get all expenses (protected route)
router.get("/allexpenses", authenticateToken, getAllExpenses);

//  Update expense (with image)
// router.put("/update/:id", authenticateToken, upload.single("image"), updateExpense);

router.put("/update/:id", authenticateToken, upload.single("image"), updateExpense);


//  Delete expense
router.delete("/delete/:id", authenticateToken, deleteExpense);

module.exports = router;
