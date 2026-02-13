import express from "express";
import type { Request, Response, NextFunction } from "express";
import { registerUser, changePassword, loginUser, getProfile } from "../controllers/auth.controller.ts";
import { registerSchema, loginSchema, changePasswordSchema } from "../validators/auth.validator.ts";
import { authMiddleware } from "../middlewares/auth.middleware.ts";

const router = express.Router();

// REGISTER
router.post("/register", (req, res, next) => {
    try {
        registerSchema.parse(req.body);
        next();
    } catch (err: any) {
        return res.status(400).json({
            error: err.errors[0].message
        });
    }
}, registerUser);

// LOGIN
router.post("/login", (req, res, next) => {
    try {
        loginSchema.parse(req.body);
        next();
    } catch (err: any) {
        return res.status(400).json({
            error: err.errors[0].message
        });
    }
}, loginUser);

// CHANGE PASSWORD
router.patch("/change-password", (req: Request, res: Response, next: NextFunction) => {
    try {
        changePasswordSchema.parse(req.body);
        next();
    } catch (err: any) {
        return res.status(400).json({
            error: err.errors[0].message
        });
    }
}, changePassword);

// PROFILE
router.get("/profile", authMiddleware, getProfile);

// LOGOUT  
router.post("/logout", (req, res) => {
    res.json({
        message: "Logout successful. Please delete token on client side."
    });
});



export default router;
