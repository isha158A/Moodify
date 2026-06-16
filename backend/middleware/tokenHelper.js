import jwt from "jsonwebtoken";

export const generateToken = (userId, email) => {
  return jwt.sign(
    { _id: userId, email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

export const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return { valid: true, data: decoded };
  } catch (err) {
    return { valid: false, message: "Invalid or expired token" };
  }
};