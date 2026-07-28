import type { Request, Response, NextFunction } from 'express';
import type { CustomRequest } from '../config/CustomReq.ts';

const verifyRoles = (...roles: number[]) => {
    return (req: CustomRequest, res: Response, next: NextFunction) => {
        if (!req?.roles) return res.sendStatus(401);
        const rolesArray = [...roles];
        console.log(rolesArray)
        console.log(req.roles);
        const result = req.roles.map((role: number) => rolesArray.includes(role)).find((val: boolean) => val === true);
        if (!result) return res.sendStatus(401);
        next();
    }
}

export default verifyRoles;