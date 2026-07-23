import express from 'express';
const router = express.Router();
import authController from '../controller/authController.ts';

router.post('/', authController.handleLogin);

export default router;