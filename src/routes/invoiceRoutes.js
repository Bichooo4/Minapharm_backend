import { Router } from 'express';
import { getAllInvoices, getInvoiceById, createInvoice } from '../controllers/invoiceController.js';
import { validateInvoiceCreate } from '../middleware/validation/invoiceValidation.js';

const router = Router();

router.get('/', getAllInvoices);
router.get('/:id', getInvoiceById);
router.post('/', validateInvoiceCreate, createInvoice);

export default router;
