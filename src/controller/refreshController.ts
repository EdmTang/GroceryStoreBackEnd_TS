import User from '../data/User.ts'
import jwt from 'jsonwebtoken'
import type { VerifyErrors, JwtPayload } from 'jsonwebtoken'
import type { RequestHandler } from 'express'
import type { CustomJwtPayload } from '../config/customJWTpayload.ts'

export const handleRefreshToken: RequestHandler = async (req, res) => {
    const cookie = req.cookies;
    if(!cookie?.jwt) return res.status(401).json({ 'message': 'No Cookie Found'})
    const refreshToken = cookie.jwt;
    const foundUser = await User.findOne({ refreshToken }).exec();
    if(!foundUser) return res.sendStatus(403);

    jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET as string,
        (err: VerifyErrors | null, decoded: any) => {
            const payload = decoded as CustomJwtPayload;

            if(err || foundUser.username !== payload.username) return res.sendStatus(401);
            const roles = Object.values(foundUser.roles);
            const accessToken = jwt.sign(
                { 
                    "UserInfo": {
                        "username": payload.username, 
                        "roles": roles
                    } 
                },
                process.env.ACCESS_TOKEN_SECRET as string,
                { expiresIn: '30m' }
            );
            console.log(accessToken);
            res.json({ accessToken });
        }
    )
}