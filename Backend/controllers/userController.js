const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer=require("nodemailer");
require('dotenv').config();


// const register = async (req, res) => {
//   const { userName, email, password, phoneNumber } = req.body;
//   const parsedPhoneNumber = parseInt(phoneNumber);

//   try {
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(409).json({ success: false, message: 'Email already registered' });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     await User.create({
//       userName,
//       email,
//       password: hashedPassword,
//       phoneNumber: parsedPhoneNumber  
//     });

//     res.status(201).json({ success: true, message: 'User registered successfully' });

//   } catch (error) {
//     console.error('Registration error:', error);
//     res.status(500).json({ success: false, message: 'Server error during registration' });
//   }
// }



let verificationCodes = {}; // temporary store

const register = async (req, res) => {
  try {
    const { userName, email, password, phoneNumber } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      userName,
      email,
      password: hashedPassword,
      phoneNumber,
      verified: false,
    });
    await newUser.save();

    // ✅ Generate a 6-digit verification code
    const code = Math.floor(100000 + Math.random() * 900000);
    verificationCodes[email] = code;

    // ✅ Log OTP and email to console for debugging
    console.log("======================================");
    console.log("📧 Verification Email:", email);
    console.log("🔐 OTP:", code);
    console.log("======================================");

    // ✅ Send verification email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.Email, // check your .env variable names
        pass: process.env.pass,
      },
    });

    await transporter.sendMail({
      from: process.env.Email,
      to: email,
      subject: "Verify your Email",
      text: `Your verification code is: ${code}`,
    });

    res.json({ message: "Verification code sent to your email" });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: error.message });
  }
};



     const  verifyEmail = async (req, res) => {
  const { email, code } = req.body;
  if (verificationCodes[email] && verificationCodes[email] == code) {
    await User.findOneAndUpdate({ email }, { verified: true });
    delete verificationCodes[email];
    return res.json({ message: "Email verified successfully" });
  }
  res.status(400).json({ message: "Invalid verification code" });
};



const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found. Please register." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Incorrect password" });
    }

  
    const token = jwt.sign(
      { id: user._id,
       email: user.email },
       process.env.Jwt_secretkey
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        userName: user.userName,   
        email: user.email,
        phoneNumber: user.phoneNumber
      }
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ success: false, message: "Server error during login" });
  }
};

module.exports = { register, login ,verifyEmail};
