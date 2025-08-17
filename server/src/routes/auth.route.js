import express from "express";
import { loginUser, logoutUser, registerUser } from "../controllers/auth.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);

router.get("/isauthenticated" , isAuthenticated, (req, res) => {

    res.status(200).json({
    role: req.role,
    success: true,
  });
})

export default router;
