import express from 'express';
const router = express.Router();
import handlelogout from '../controller/logoutController.ts';

router.get('/', handlelogout);

export default router;