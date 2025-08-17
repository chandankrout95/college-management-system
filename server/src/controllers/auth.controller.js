import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, regNo, role, course, department, passIn, passOut } = req.body;

    if (!name || !email || !password || !regNo || !role) {
      return res.status(400).json({success: false, message: "Please fill all required fields" });
    }

    if (role === "student") {
      if (!course || !department || !passIn || !passOut) {
        return res.status(400).json({success: false, message: "Student must provide course, department, passIn and passOut." });
      }
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({success: false, message: "Email already registered" });
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    const userData = {
      name,
      email,
      passwordHash,
      regNo,
      role,
    };

    if (role === "student") {
      userData.course = course;
      userData.department = department;
      userData.passIn = passIn;
      userData.passOut = passOut;
    }

    const user = await User.create(userData);

    generateToken(res, user._id);

    res.status(201).json({
      success: true,
      message: `${role} registered successfully`,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });

  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+passwordHash");
    if (!user) {
      return res.status(401).json({success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({success: false, message: "Invalid email or password" });
    }

    generateToken(res, user._id, user.role);

    const userData = user.toObject();
    delete userData.passwordHash;

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: userData
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({success: false, message: "Server error" });
  }
};


export const logoutUser = (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0)
  });
  res.json({success: true, message: "Logged out successfully" });
};
