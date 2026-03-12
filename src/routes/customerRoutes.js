import { Router } from 'express';
import { getAllCustomers, getCustomerById, addNewCustomer } from '../controllers/customerController.js';

const router = Router();

router.get('/', getAllCustomers);
router.post('/', addNewCustomer);
router.get('/:id', getCustomerById);

export default router;