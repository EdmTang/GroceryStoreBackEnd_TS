import jwt from 'jsonwebtoken';
import type { RequestHandler } from 'express';
import type { VerifyErrors } from 'jsonwebtoken'
import type { CustomRequest } from '../config/CustomReq.ts';
import type { CustomJwtPayload } from '../config/customJWTpayload.ts'


const verifyJWT: RequestHandler = (req: CustomRequest, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization as string;
    if (!authHeader?.startsWith('Bearer ')) return res.sendStatus(401);
    const token = authHeader.split(' ')[1] as string;
    jwt.verify(
        token, 
        process.env.ACCESS_TOKEN_SECRET as string, 
        (err: VerifyErrors | null, decoded: any) => {
            const payload = decoded as CustomJwtPayload;
            if (err) { 
                if (err.name === 'TokenExpiredError') {
                    return res.status(401).json({ message: 'Access token expired', code: 'TOKEN_EXPIRED' });
                }
                return res.status(401).json({ 'message': 'Unauthorized to add' })
            }
            req.user = payload.UserInfo.username;
            req.roles = payload.UserInfo.roles;
            next();
        }
    );
};

export default verifyJWT;