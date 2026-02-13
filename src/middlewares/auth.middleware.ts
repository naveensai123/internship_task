import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
dotenv.config();




//authentication middleware
const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization; // Authorization: Bearer TOKEN

    if (!authHeader) {
        return res.status(401).json({
            error: "No token provided"
        });
    }

    const token = authHeader.split(" ")[1]; // Extract token and remove "Bearer " prefix

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as jwt.JwtPayload; //verify token
        req.userId = decoded.userId; // save user id
        next();
    } catch (error) {
        return res.status(401).json({
            error: "Invalid token"
        });
    }
};


export {
    authMiddleware
};
