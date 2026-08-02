import express from 'express';
const router = express.Router();
import { handleRefreshToken } from '../controller/refreshController.ts';

router.get('/', handleRefreshToken);

export default router;