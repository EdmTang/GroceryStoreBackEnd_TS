import Order from '../data/Order.ts';
import crypto from 'crypto';
import type { Response } from 'express';
import type { CustomRequest } from '../config/CustomReq.ts';

const makeOrder = async (req: CustomRequest, res: Response) => {
    const goods = req.body;
    if (!goods) {
        return res.status(400).json({ 'message': 'No goods provided.' });
    }
    if (!req.user) {
        return res.status(401).json({ 'message': 'Unauthorized' });
    }
    try {
        const result = await Order.create({
            user: req.user,
            orderNumber: crypto.randomInt(100,1000) + Date.now(),
            goods: req.body,
        });
        res.status(201).json(result);
    } catch (err) {
        console.log(err);
        res.status(500).json({ 'message': 'Error creating order' });
    }
}

const getOrders = async (req: CustomRequest, res: Response) => {
    if(!req?.params?.name) { 
        return res.status(400).json({'message': 'Name required'})
    }
    try{
        const list = await Order.find({ user: req.params.name as String }).exec();
    res.json(list);
    } catch(err) {
        console.log(err);
        res.status(500).json({ 'message': 'Error fetching orders' });
    }
    
}

export { makeOrder, getOrders };