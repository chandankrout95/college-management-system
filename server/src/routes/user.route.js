import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { getDashboardData, getSidebarOption } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/sidebar-options",isAuthenticated, getSidebarOption);
router.get("/dashboard",isAuthenticated, getDashboardData);

export default router;
