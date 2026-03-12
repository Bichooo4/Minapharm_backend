import { pool } from '../config/db.js';
import { randomUUID } from 'node:crypto';
import BadRequest from '../errors/BadRequest.js';
import NotFound from '../errors/NotFound.js';
import { getCustomerById } from '../models/customerModel.js';
import { getStockByItemId, incrementStock, decrementStock } from '../models/stockModel.js';
import {
    createInvoiceHead,
    createInvoiceDetail,
    getAllInvoiceHeads,
    getInvoiceHeadByCode,
    getInvoiceHeadById,
    getInvoiceDetailsByInvoiceId
} from '../models/invoiceModel.js';
import { buildPaginationMeta } from '../utils/pagination.js';

const generateInvoiceCode = (invoiceType) => {
    const prefix = invoiceType === 'RETURN' ? 'RET' : 'SAL';
    const now = new Date();
    const datePart = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0')
    ].join('');
    const randomPart = randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();

    return `${prefix}-${datePart}-${randomPart}`;
};

const validateInvoiceType = (invoiceType) => {
    if (!['SALE', 'RETURN'].includes(invoiceType)) {
        throw new BadRequest('Invoice type must be either SALE or RETURN');
    }
};

const generateUniqueInvoiceCode = async (invoiceType, client = pool) => {
    validateInvoiceType(invoiceType);

    for (let attempt = 0; attempt < 10; attempt += 1) {
        const code = generateInvoiceCode(invoiceType);
        const existingInvoice = await getInvoiceHeadByCode(code, client);

        if (!existingInvoice) {
            return code;
        }
    }

    throw new BadRequest('Unable to generate a unique invoice code');
};

const getInvoiceByIdService = async (id, client = pool) => {
    const invoiceHead = await getInvoiceHeadById(id, client);

    if (!invoiceHead) {
        throw new NotFound('Invoice not found');
    }

    const details = await getInvoiceDetailsByInvoiceId(id, client);

    return {
        ...invoiceHead,
        items: details
    };
};

const getInvoiceByCodeService = async (code, client = pool) => {
    const invoiceHead = await getInvoiceHeadByCode(code, client);

    if (!invoiceHead) {
        throw new NotFound('Invoice not found');
    }

    const details = await getInvoiceDetailsByInvoiceId(invoiceHead.id, client);

    return {
        ...invoiceHead,
        items: details
    };
};

const getAllInvoicesService = async ({ page, limit, offset }) => {
    const { rows, total } = await getAllInvoiceHeads({ page, limit, offset });

    return {
        invoices: rows,
        pagination: buildPaginationMeta({
            page,
            limit,
            total
        })
    };
};

const getInvoiceCodePreviewService = async (invoiceType) => {
    return {
        code: await generateUniqueInvoiceCode(invoiceType)
    };
};

const createInvoiceService = async ({
    code,
    customer_id,
    invoice_type,
    invoice_date,
    items
}) => {
    const customer = await getCustomerById(customer_id);

    if (!customer) {
        throw new NotFound('Customer not found');
    }

    const client = await pool.connect();

    try {
        await client.query('BEGIN');
        const invoiceCode = code
            ? (await getInvoiceHeadByCode(code, client) ? await generateUniqueInvoiceCode(invoice_type, client) : code)
            : await generateUniqueInvoiceCode(invoice_type, client);

        let grandTotal = 0;
        const preparedItems = [];

        for (const line of items) {
            const itemResult = await client.query(
                'SELECT * FROM items WHERE id = $1 FOR SHARE',
                [line.item_id]
            );
            const item = itemResult.rows[0];

            if (!item) {
                throw new NotFound(`Item not found with id ${line.item_id}`);
            }

            const unitPrice = Number(item.price);
            const totalPrice = unitPrice * Number(line.quantity);

            preparedItems.push({
                item_id: line.item_id,
                quantity: Number(line.quantity),
                unit_price: unitPrice,
                total_price: totalPrice
            });

            grandTotal += totalPrice;
        }

        const invoiceHead = await createInvoiceHead({
            code: invoiceCode,
            customer_id,
            invoice_type,
            total_amount: grandTotal,
            invoice_date
        }, client);

        for (const line of preparedItems) {
            await createInvoiceDetail({
                invoice_id: invoiceHead.id,
                item_id: line.item_id,
                quantity: line.quantity,
                unit_price: line.unit_price,
                total_price: line.total_price
            }, client);

            if (invoice_type === 'SALE') {
                await decrementStock(line.item_id, line.quantity, client);
            }

            if (invoice_type === 'RETURN') {
                const stockRow = await getStockByItemId(line.item_id, client);

                if (!stockRow) {
                    throw new NotFound(`Stock not found for item ${line.item_id}`);
                }

                await incrementStock(line.item_id, line.quantity, client);
            }
        }

        await client.query('COMMIT');

        return await getInvoiceByIdService(invoiceHead.id);
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

export {
    getAllInvoicesService,
    getInvoiceByCodeService,
    getInvoiceByIdService,
    getInvoiceCodePreviewService,
    createInvoiceService
};
