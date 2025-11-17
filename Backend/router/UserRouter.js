const express = require("express");
const router = express.Router();

const { register, login,verifyEmail } = require("../controllers/userController");

router.post("/register", register);
router.post("/login", login);
router.post("/verify",verifyEmail);

module.exports = router;
