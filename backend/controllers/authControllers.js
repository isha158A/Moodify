import User from "../models/user.js";
import { hashPassword, comparePassword } from "../middleware/passwordHelper.js";
import { generateToken } from "../middleware/tokenHelper.js";
import { validateSignup, validateSignin } from "../middleware/validator.js";

// ───── SIGNUP ─────
const signup = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    const errors = validateSignup({ firstName, lastName, email, password });
    if (errors.length) {
      return res.status(400).json({ success: false, errors });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }
    
    const hashedPassword = await hashPassword(password);

    const newUser = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    const token = generateToken(newUser._id, newUser.email);

    return res.status(201).json({
      success: true,
      token,
      user: newUser,
    });

  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ───── SIGNIN ─────
const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    console.log("email:", email);
    console.log("password:", password);
    console.log("user:", user);
    console.log("stored password:", user?.password);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    const token = generateToken(user._id, user.email);

    return res.status(200).json({
      success: true,
      token,
      user,
    });

  } catch (err) {
        console.log("SIGNIN ERROR:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }

};
const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
export default { signup, signin, getUser };
