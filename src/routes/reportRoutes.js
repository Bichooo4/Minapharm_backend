import { Router } from 'express';
import { getTotalSales, getTotalReturns, getSalesByItem, getSalesByCustomer } from '../controllers/reportController.js';

const router = Router();

router.get('/total-sales', getTotalSales);
router.get('/total-returns', getTotalReturns);
router.get('/sales-by-item', getSalesByItem);
router.get('/sales-by-customer', getSalesByCustomer);

export default router;