import type { RequestHandler } from 'express';
import type { CustomRequest } from '../config/CustomReq.ts';
import type { VerifyErrors, JwtPayload } from 'jsonwebtoken'

const verifyRoles = (...roles: number[]): RequestHandler => {
    return (req, res, next) => {
        const customReq = req as CustomRequest;
        if (!customReq?.roles) return res.status(401).json({ 'message': 'Unauthorized, no roles' });
        const rolesArray = [...roles];
        console.log(rolesArray)
        console.log(customReq.roles);
        const result = customReq.roles.map((role: number) => rolesArray.includes(role)).find((val: boolean) => val === true);
        if (!result) return res.status(401).json({ 'message': 'Unauthorized, invalid role' });
        next();
    }
}

export default verifyRoles;