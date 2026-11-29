import express from 'express';
import {completeProfile, getProfile,  updateProfile, getUsers, registerUser, loginUser, registerAdmin,  verifyOtp } from '../controllers/authController.js';
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js';

const authRouter = express.Router();

authRouter.post('/register', registerUser);
authRouter.post("/verify-otp", verifyOtp);
authRouter.post("/complete-profile", completeProfile);

authRouter.post("/login", loginUser);
authRouter.post("/register-admin", registerAdmin);

// protected routes
authRouter.get("/me", authenticateToken, getProfile);
authRouter.put("/update-profile", authenticateToken, updateProfile);

authRouter.get("/users", authenticateToken, authorizeRoles("admin"), getUsers);

export default authRouter;