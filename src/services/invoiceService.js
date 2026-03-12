import { pool } from '../config/db.js';
import NotFound from '../errors/NotFound.js';
import { getCustomerById } from '../models/customerModel.js';
import { getStockByItemId, incrementStock, decrementStock } from '../models/stockModel.js';
import {
    createInvoiceHead,
    createInvoiceDetail,
    getAllInvoiceHeads,
    getInvoiceHeadById,
    getInvoiceDetailsByInvoiceId
} from '../models/invoiceModel.js';

const generateInvoiceCode = (invoiceType) => {
    const prefix = invoiceType === 'RETURN' ? 'RET' : 'SAL';
    return `${prefix}-${Date.now()}`;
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

const getAllInvoicesService = async () => {
    return await getAllInvoiceHeads();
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
            code: code || generateInvoiceCode(invoice_type),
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

export { getAllInvoicesService, getInvoiceByIdService, createInvoiceService };
