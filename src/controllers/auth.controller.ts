import type { Request, Response } from "express";
import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
import {
    createUser,
    updateUserPassword,
    getUserByEmail,
    getUserById,
    isPasswordMatch
} from "../services/auth.service.ts";

//create
const registerUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        await createUser({ name, email, password });

        res.json({
            message: "User registered successfully"
        });
    } catch (error) {
        console.error("DB ERROR ", error);
        res.status(500).json({
            error: "Something went wrong"
        });
    }
};

//update
const changePassword = async (req: Request, res: Response) => {
    try {
        const { email, newPassword } = req.body;

        const updatedCount = await updateUserPassword({ email, newPassword });

        // optional safety check
        if (updatedCount === 0) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.json({
            message: "Password updated successfully"
        });
    } catch (error) {
        console.error("DB ERROR ", error);
        res.status(500).json({
            error: "Something went wrong"
        });
    }
};

//read
const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        // 1️ find user
        const user = await getUserByEmail(email);

        if (!user) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        // 2️ compare password
        const isMatch = await isPasswordMatch(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        // 3️ generate token
        const token = jwt.sign(
            { userId: user.id },  //payload (store data inside the token)
            process.env.JWT_SECRET as string,  //secret key
            { expiresIn: "1d" }    //expiry time
        );

        res.json({
            message: "Login successful",
            token
        });
    } catch (error) {
        console.error("LOGIN ERROR ", error);
        res.status(500).json({ error: "Something went wrong" });
    }
};

//read
const getProfile = async (req: Request, res: Response) => {
    try {
        const user = await getUserById(req.userId!);

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.json({
            message: "Profile fetched successfully",
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.error("PROFILE ERROR ", error);
        res.status(500).json({
            error: "Something went wrong"
        });
    }
};



export {
    registerUser,
    changePassword,
    loginUser,
    getProfile
};
