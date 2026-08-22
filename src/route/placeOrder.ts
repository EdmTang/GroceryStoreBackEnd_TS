import express from "express";
const router = express.Router();
import { makeOrder, getOrders } from "../controller/orderController.ts";

router.route('/')
    .post(makeOrder);

router.route('/:name')
    .get(getOrders);

export default router;