import {
    createInvoiceService,
    getAllInvoicesService,
    getInvoiceByCodeService,
    getInvoiceByIdService,
    getInvoiceCodePreviewService
} from '../services/invoiceService.js';
import { parsePaginationParams } from '../utils/pagination.js';

const getAllInvoices = async (req, res, next) => {
    try {
        const paginationParams = parsePaginationParams(req.query);
        const { invoices, pagination } = await getAllInvoicesService(paginationParams);

        res.status(200).json({
            success: true,
            data: invoices,
            pagination
        });
    } catch (error) {
        next(error);
    }
};

const getInvoiceById = async (req, res, next) => {
    try {
        const invoice = await getInvoiceByIdService(Number(req.params.id));

        res.status(200).json({
            success: true,
            data: invoice
        });
    } catch (error) {
        next(error);
    }
};

const getInvoiceByCode = async (req, res, next) => {
    try {
        const invoice = await getInvoiceByCodeService(req.params.code);

        res.status(200).json({
            success: true,
            data: invoice
        });
    } catch (error) {
        next(error);
    }
};

const getInvoiceCodePreview = async (req, res, next) => {
    try {
        const preview = await getInvoiceCodePreviewService(req.query.invoice_type || 'SALE');

        res.status(200).json({
            success: true,
            data: preview
        });
    } catch (error) {
        next(error);
    }
};

const createInvoice = async (req, res, next) => {
    try {
        const invoice = await createInvoiceService(req.body);

        res.status(201).json({
            success: true,
            message: 'Invoice created successfully',
            data: invoice
        });
    } catch (error) {
        next(error);
    }
};

export { getAllInvoices, getInvoiceById, getInvoiceByCode, getInvoiceCodePreview, createInvoice };
