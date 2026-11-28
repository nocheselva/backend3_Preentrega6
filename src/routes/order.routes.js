import { Router } from 'express';
import { OrderController } from '../controllers/order.controller.js';

const router = Router();

router.get('/', OrderController.getAll);
router.get('/:oid', OrderController.getById);
router.post('/', OrderController.create);
router.patch('/:oid/status', OrderController.updateStatus);

export default router;