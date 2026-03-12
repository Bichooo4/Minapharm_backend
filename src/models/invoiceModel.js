import { pool } from '../config/db.js';

const createInvoiceHead = async ({
    code,
    customer_id,
    invoice_type,
    total_amount,
    invoice_date
}, client = pool) => {
    const query = invoice_date
        ? `
            INSERT INTO invoice_heads (code, customer_id, invoice_type, total_amount, invoice_date)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *;
        `
        : `
            INSERT INTO invoice_heads (code, customer_id, invoice_type, total_amount)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;

    const values = invoice_date
        ? [code, customer_id, invoice_type, total_amount, invoice_date]
        : [code, customer_id, invoice_type, total_amount];
    const result = await client.query(query, values);
    return result.rows[0];
};

const createInvoiceDetail = async ({
    invoice_id,
    item_id,
    quantity,
    unit_price,
    total_price
}, client = pool) => {
    const query = `
        INSERT INTO invoice_details (invoice_id, item_id, quantity, unit_price, total_price)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *;
    `;

    const values = [invoice_id, item_id, quantity, unit_price, total_price];
    const result = await client.query(query, values);
    return result.rows[0];
};

const getAllInvoiceHeads = async ({ page, limit, offset } = {}, client = pool) => {
    const baseQuery = `
        SELECT
            ih.*,
            c.name AS customer_name,
            c.email AS customer_email
        FROM invoice_heads ih
        INNER JOIN customers c ON c.id = ih.customer_id
    `;

    const countResult = await client.query(`
        SELECT COUNT(*)::int AS total
        FROM invoice_heads;
    `);

    const result = await client.query(`
        ${baseQuery}
        ORDER BY ih.invoice_date DESC, ih.id DESC
        LIMIT $1
        OFFSET $2;
    `, [limit, offset]);

    return {
        rows: result.rows,
        total: countResult.rows[0]?.total ?? 0
    };
};

const getInvoiceHeadByCode = async (code, client = pool) => {
    const query = `
        SELECT
            ih.*,
            c.name AS customer_name,
            c.email AS customer_email
        FROM invoice_heads ih
        INNER JOIN customers c ON c.id = ih.customer_id
        WHERE ih.code = $1
        LIMIT 1;
    `;

    const result = await client.query(query, [code]);
    return result.rows[0];
};

const getInvoiceHeadById = async (id, client = pool) => {
    const query = `
        SELECT
            ih.*,
            c.name AS customer_name,
            c.email AS customer_email
        FROM invoice_heads ih
        INNER JOIN customers c ON c.id = ih.customer_id
        WHERE ih.id = $1;
    `;

    const result = await client.query(query, [id]);
    return result.rows[0];
};

const getInvoiceDetailsByInvoiceId = async (invoiceId, client = pool) => {
    const query = `
        SELECT
            idt.id,
            idt.invoice_id,
            idt.item_id,
            i.code AS item_code,
            i.name AS item_name,
            idt.quantity,
            idt.unit_price,
            idt.total_price
        FROM invoice_details idt
        INNER JOIN items i ON i.id = idt.item_id
        WHERE idt.invoice_id = $1
        ORDER BY idt.id ASC;
    `;

    const result = await client.query(query, [invoiceId]);
    return result.rows;
};

export {
    createInvoiceHead,
    createInvoiceDetail,
    getAllInvoiceHeads,
    getInvoiceHeadByCode,
    getInvoiceHeadById,
    getInvoiceDetailsByInvoiceId
};
