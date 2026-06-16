import express from "express";
const router = express.Router();
import { requireSignIn } from "../middleware/authmiddleware.js";
import User from "../models/user.js";
router.get("/profile", requireSignIn, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password");

        res.status(200).json({
            success: true,
            user,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
});
router.put("/update", requireSignIn, async (req, res) => {
    try {
        const { firstName, lastName, phone } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            {
                $set: {
                    firstName,
                    lastName,
                    phone
                }
            },
            { new: true }
        );

        res.json({ success: true, user: updatedUser });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
router.delete("/delete", requireSignIn, async (req, res) => {
    try {
        await User.findByIdAndDelete(req.user._id);

        res.json({ success: true, message: "User deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
import {
  addToMyList,
  removeFromMyList,
  getMyList
} from "../controllers/userControllers.js";

router.post("/my-list", requireSignIn, addToMyList);
router.delete("/my-list/:id", requireSignIn, removeFromMyList);
router.get("/my-list", requireSignIn, getMyList);
export default router;

