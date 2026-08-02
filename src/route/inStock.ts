import express from 'express';
import {addProduce, deleteProduce, getAllProduce, updateProduce} from '../controller/produceController.ts';
import roles from '../config/roles_list.ts';
import verifyRoles from '../Middleware/verifyRoles.ts';
const router = express.Router();

router.route('/')
    .get(getAllProduce)
    .post(verifyRoles(roles.Admin, roles.Editor), addProduce)
    .put(verifyRoles(roles.Admin, roles.Editor), updateProduce)
    .delete(verifyRoles(roles.Admin, roles.Editor), deleteProduce)

export default router;