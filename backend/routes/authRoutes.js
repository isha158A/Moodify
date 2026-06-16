
import express from "express";
const router = express.Router();

import authControllers from "../controllers/authControllers.js";
console.log("Auth routes loaded");
import { requireSignIn } from "../middleware/authmiddleware.js";


router.post("/signup", authControllers.signup);
router.post("/signin", authControllers.signin);

export default router;




