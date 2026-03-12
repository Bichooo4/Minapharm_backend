import { Router } from 'express';
import {
    getAllInvoices,
    getInvoiceById,
    getInvoiceByCode,
    getInvoiceCodePreview,
    createInvoice
} from '../controllers/invoiceController.js';
import { validateInvoiceCreate } from '../middleware/validation/invoiceValidation.js';

const router = Router();

router.get('/preview-code', getInvoiceCodePreview);
router.get('/code/:code', getInvoiceByCode);
router.get('/', getAllInvoices);
router.get('/:id', getInvoiceById);
router.post('/', validateInvoiceCreate, createInvoice);

export default router;
