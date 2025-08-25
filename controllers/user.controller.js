const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const jwtConfig = require("../config/jwt.config");

const createUser = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      devices: [],
    });

    await user.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const loginUser = async (req, res) => {
  console.log(jwtConfig);

  const { email, password, deviceId } = req.body;

  if (!email || !password || !deviceId) {
    return res
      .status(400)
      .json({ message: "Email, password, and device ID are required" });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const deviceIndex = user.devices.findIndex(
      (device) => device.deviceId === deviceId
    );
    if (deviceIndex === -1) {
      user.devices.push({ deviceId, lastLogin: new Date() });
    } else {
      user.devices[deviceIndex].lastLogin = new Date();
    }
    await user.save();

    const token = jwt.sign({ userId: user._id }, jwtConfig.secret, {
      expiresIn: jwtConfig.expiresIn,
    });
    res.json({ token, message: "Login successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createUser,
  loginUser,
};
