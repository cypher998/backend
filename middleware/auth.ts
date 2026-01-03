import { Request, Response, NextFunction } from 'express';
declare global {
    namespace Express {
        interface Request {
            userId: string
        }
    }
}
import jwt, { JwtPayload } from "jsonwebtoken"
import dotenv from 'dotenv';
dotenv.config();


export function auth(req: Request, res: Response, next: NextFunction){
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];
   //     console.log("Authorization Header:", req.headers['authorization']);


        if (!token) {
             res.status(401).json({ message: 'Access token missing' });
             return
            }

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string ) as JwtPayload
        req.userId = decoded.id
        next()
    }
    catch (error) {
        console.error("Authentication error:", error);
        res.status(403).json({ message: "You are not logged in" });
        return 
    }
}