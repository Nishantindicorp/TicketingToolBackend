const mongoose = require("mongoose");

const emailValidator = (email) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: emailValidator,
      message:
        'Please enter a valid email address (must contain "@" and a domain).',
    },
  },
  password: { type: String, required: true },
  devices: [{ deviceId: String, lastLogin: Date }],
});

module.exports = mongoose.model("User", userSchema);
