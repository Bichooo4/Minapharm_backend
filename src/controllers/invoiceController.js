import { createInvoiceService, getAllInvoicesService, getInvoiceByIdService } from '../services/invoiceService.js';

const getAllInvoices = async (req, res, next) => {
    try {
        const invoices = await getAllInvoicesService();

        res.status(200).json({
            success: true,
            data: invoices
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

export { getAllInvoices, getInvoiceById, createInvoice };
