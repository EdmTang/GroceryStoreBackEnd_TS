import express from 'express';
import {addProduce, deleteProduce, getAllProduce, updateProduce} from '../controller/produceController.ts';
import roles from '../config/roles_list.ts';
const router = express.Router();

router.route('/')
    .get(getAllProduce)
    .post(addProduce)
    .put(updateProduce)
    .delete(deleteProduce)

export default router;