const mongoose = require('mongoose');
const { Schema } = mongoose;

const UserSchema = new Schema({
  userName: String,
  email: String,
  password: String,
  phoneNumber: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('user', UserSchema);


