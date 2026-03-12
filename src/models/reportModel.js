import { pool } from '../config/db.js';

const getTotalSales = async () => {
    const query = `
        SELECT SUM(total_amount) AS total_sales
        FROM invoice_heads
        WHERE invoice_type = 'SALE';
    `;
    const result = await pool.query(query);
    return result.rows[0];
};

const getTotalReturns = async () => {
    const query = `
        SELECT SUM(total_amount) AS total_returns
        FROM invoice_heads
        WHERE invoice_type = 'RETURN';
    `;
    const result = await pool.query(query);
    return result.rows[0];
};

const getSalesByItem = async ({ itemId, limit = 5 }) => {
    const query = itemId
        ? `
            SELECT
                i.id AS item_id,
                i.code AS item_code,
                i.name AS item_name,
                SUM(CASE WHEN ih.invoice_type = 'SALE' THEN idt.quantity ELSE 0 END) AS sold_quantity,
                SUM(CASE WHEN ih.invoice_type = 'RETURN' THEN idt.quantity ELSE 0 END) AS returned_quantity,
                SUM(CASE WHEN ih.invoice_type = 'SALE' THEN idt.total_price ELSE 0 END) AS sales_amount,
                SUM(CASE WHEN ih.invoice_type = 'RETURN' THEN idt.total_price ELSE 0 END) AS return_amount,
                SUM(CASE WHEN ih.invoice_type = 'SALE' THEN idt.total_price ELSE -idt.total_price END) AS net_amount
            FROM invoice_details idt
            INNER JOIN invoice_heads ih ON ih.id = idt.invoice_id
            INNER JOIN items i ON i.id = idt.item_id
            WHERE i.id = $1
            GROUP BY i.id, i.code, i.name
            ORDER BY net_amount DESC, i.name ASC;
        `
        : `
            SELECT
                i.id AS item_id,
                i.code AS item_code,
                i.name AS item_name,
                SUM(CASE WHEN ih.invoice_type = 'SALE' THEN idt.quantity ELSE 0 END) AS sold_quantity,
                SUM(CASE WHEN ih.invoice_type = 'RETURN' THEN idt.quantity ELSE 0 END) AS returned_quantity,
                SUM(CASE WHEN ih.invoice_type = 'SALE' THEN idt.total_price ELSE 0 END) AS sales_amount,
                SUM(CASE WHEN ih.invoice_type = 'RETURN' THEN idt.total_price ELSE 0 END) AS return_amount,
                SUM(CASE WHEN ih.invoice_type = 'SALE' THEN idt.total_price ELSE -idt.total_price END) AS net_amount
            FROM invoice_details idt
            INNER JOIN invoice_heads ih ON ih.id = idt.invoice_id
            INNER JOIN items i ON i.id = idt.item_id
            GROUP BY i.id, i.code, i.name
            ORDER BY net_amount DESC, i.name ASC
            LIMIT $1;
        `;

    const result = await pool.query(query, itemId ? [itemId] : [limit]);
    return result.rows;
};

const getSalesByCustomer = async ({ from, to, customerId, limit = 5 }) => {
    let query = `
        SELECT
            c.id AS customer_id,
            c.name AS customer_name,
            c.email AS customer_email,
            SUM(CASE WHEN ih.invoice_type = 'SALE' THEN ih.total_amount ELSE 0 END) AS sales_amount,
            SUM(CASE WHEN ih.invoice_type = 'RETURN' THEN ih.total_amount ELSE 0 END) AS return_amount,
            SUM(CASE WHEN ih.invoice_type = 'SALE' THEN ih.total_amount ELSE -ih.total_amount END) AS net_amount,
            COUNT(ih.id) AS invoice_count
        FROM invoice_heads ih
        INNER JOIN customers c ON c.id = ih.customer_id
    `;

    const params = [];
    const conditions = [];

    if (customerId) {
        params.push(customerId);
        conditions.push(`c.id = $${params.length}`);
    }

    if (from) {
        params.push(from);
        conditions.push(`ih.invoice_date >= $${params.length}`);
    }

    if (to) {
        params.push(to);
        conditions.push(`ih.invoice_date <= $${params.length}`);
    }

    if (conditions.length > 0) {
        query += ` WHERE ${conditions.join(' AND ')}`;
    }

    query += `
        GROUP BY c.id, c.name, c.email
        ORDER BY net_amount DESC, c.name ASC
    `;

    if (!customerId) {
        params.push(limit);
        query += ` LIMIT $${params.length}`;
    }

    query += ';';

    const result = await pool.query(query, params);
    return result.rows;
};

export { getTotalSales, getTotalReturns, getSalesByItem, getSalesByCustomer };
