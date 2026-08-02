import express from 'express';
import registerController from '../controller/registerController.ts';  
const router = express.Router();

router.post('/', registerController.handleNewUser);

export default router;