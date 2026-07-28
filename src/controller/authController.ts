import User from '../data/User.ts';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import type {Request, Response} from 'express';

export const handleLogin = async (req: Request, res: Response) => {
  const { user, pwd } = req.body;

  if (!user || !pwd) return res.status(400).json({ 'message': 'Username and password are required.' });

  const foundUser = await User.findOne({ username: user }).exec();
  if (!foundUser) return res.status(401).json({ 'message': 'No such user exists' }); // Unauthorized

  const match = await bcrypt.compare(pwd, foundUser.password);
  if (!match) return res.status(401).json({ 'message': 'Unauthorized' });

  const roles = Object.values(foundUser.roles);
  const accessToken = jwt.sign(
    {
      "UserInfo": {
        "username": foundUser.username,
        "roles": roles
      }
    },
    process.env.ACCESS_TOKEN_SECRET as string,
    { expiresIn: '5m' }
  );
  const refreshToken = jwt.sign(
    { "username": foundUser.username },
    process.env.REFRESH_TOKEN_SECRET as string,
    { expiresIn: '1d' }
  );
  foundUser.refreshToken = refreshToken;
  const result = await foundUser.save();
  console.log(result);

  res.cookie('jwt', refreshToken, { httpOnly: true, sameSite: 'lax', secure: false, maxAge: 24 * 60 * 60 * 1000 });
  res.json({ accessToken: accessToken });
}

export default { handleLogin };