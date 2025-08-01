import express from "express";
import { login, register, logout, getUser, getStats, getAllUsers } from "../controllers/userController.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/getuser", isAuthenticated, getUser);
router.get("/logout", logout);
router.get("/stats", getStats);
router.get("/all", getAllUsers);

export default router;