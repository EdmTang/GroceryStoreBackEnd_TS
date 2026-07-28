import jwt from 'jsonwebtoken';
import type {Request, Response, NextFunction} from 'express';
import type { CustomRequest } from '../config/CustomReq.ts';

const verifyJWT = (req: CustomRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization || req.headers.Authorization as string;
    if (!authHeader?.startsWith('Bearer ')) return res.sendStatus(401);
    const token = authHeader.split(' ')[1] as string;
    jwt.verify(
        token, 
        process.env.ACCESS_TOKEN_SECRET as string, 
        (err: any, decoded: any) => {
            if (err) return res.sendStatus(403);
            req.user = decoded.UserInfo.username;
            req.roles = decoded.UserInfo.roles;
            next();
        }
    );
};

export default verifyJWT;