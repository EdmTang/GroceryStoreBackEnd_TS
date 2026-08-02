import User from '../data/User.ts';
import bcrypt from 'bcrypt';
import type { RequestHandler } from 'express';

const handleNewUser: RequestHandler = async (req, res) => {
    const { user, pwd } = req.body;
    if (!user || !pwd) return res.status(400).json({ 'message': 'Username and password are required.' });

    const duplicate = await User.findOne({ username: user }).exec();
    if (duplicate) return res.sendStatus(409); // Conflict

    try{
        const hashedPwd = await bcrypt.hash(pwd, 10);
        const result = await User.create({
            "username": user,
            "password": hashedPwd
        });

        console.log(result);
        res.status(201).json({ 'success': `New user ${user} created!` });
    } catch (err) {
        res.status(500).json({ 'message': 'Error creating user' });
    }
}

export default {handleNewUser};