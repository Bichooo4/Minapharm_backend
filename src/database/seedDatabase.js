import 'dotenv/config';
import { pool } from '../config/db.js';

const itemsSeed = [
    { code: 'MED-001', name: 'Paracetamol 500mg', price: 35.00, opening_stock: 260 },
    { code: 'MED-002', name: 'Ibuprofen 400mg', price: 48.50, opening_stock: 210 },
    { code: 'MED-003', name: 'Amoxicillin 500mg', price: 92.00, opening_stock: 180 },
    { code: 'SUP-001', name: 'Vitamin C 1000mg', price: 67.00, opening_stock: 240 },
    { code: 'SUP-002', name: 'Omega 3 Softgels', price: 125.00, opening_stock: 160 },
    { code: 'SUP-003', name: 'Zinc 25mg', price: 54.00, opening_stock: 190 },
    { code: 'FA-001', name: 'Bandage Roll', price: 22.00, opening_stock: 300 },
    { code: 'FA-002', name: 'Antiseptic Spray', price: 58.00, opening_stock: 170 },
    { code: 'DERM-001', name: 'Hydrating Skin Cream', price: 81.00, opening_stock: 150 },
    { code: 'CH-001', name: 'Digital Thermometer', price: 145.00, opening_stock: 90 }
];

const customersSeed = [
    { name: 'Mina Adel', email: 'mina.adel@example.com' },
    { name: 'Nour Clinic', email: 'orders@nourclinic.com' },
    { name: 'Salma Hassan', email: 'salma.hassan@example.com' },
    { name: 'El Hayah Pharmacy', email: 'purchases@elhayahpharmacy.com' },
    { name: 'Omar Sherif', email: 'omar.sherif@example.com' },
    { name: 'Al Shifa Medical Center', email: 'supply@alshifa-med.com' },
    { name: 'Yara Mostafa', email: 'yara.mostafa@example.com' },
    { name: 'Care Plus Pharmacy', email: 'buying@carepluspharmacy.com' }
];

const invoicesSeed = [
    {
        code: 'SAL-20260103-001',
        customer_email: 'orders@nourclinic.com',
        invoice_type: 'SALE',
        invoice_date: '2026-01-03 09:30:00',
        items: [
            { item_code: 'MED-001', quantity: 12 },
            { item_code: 'MED-002', quantity: 8 },
            { item_code: 'FA-001', quantity: 10 }
        ]
    },
    {
        code: 'SAL-20260105-002',
        customer_email: 'mina.adel@example.com',
        invoice_type: 'SALE',
        invoice_date: '2026-01-05 11:10:00',
        items: [
            { item_code: 'SUP-001', quantity: 5 },
            { item_code: 'SUP-003', quantity: 4 }
        ]
    },
    {
        code: 'SAL-20260108-003',
        customer_email: 'purchases@elhayahpharmacy.com',
        invoice_type: 'SALE',
        invoice_date: '2026-01-08 14:00:00',
        items: [
            { item_code: 'MED-003', quantity: 9 },
            { item_code: 'SUP-002', quantity: 6 },
            { item_code: 'FA-002', quantity: 7 }
        ]
    },
    {
        code: 'SAL-20260111-004',
        customer_email: 'salma.hassan@example.com',
        invoice_type: 'SALE',
        invoice_date: '2026-01-11 16:20:00',
        items: [
            { item_code: 'DERM-001', quantity: 3 },
            { item_code: 'CH-001', quantity: 1 },
            { item_code: 'SUP-001', quantity: 2 }
        ]
    },
    {
        code: 'RET-20260114-001',
        customer_email: 'orders@nourclinic.com',
        invoice_type: 'RETURN',
        invoice_date: '2026-01-14 10:05:00',
        items: [
            { item_code: 'MED-001', quantity: 2 },
            { item_code: 'FA-001', quantity: 1 }
        ]
    },
    {
        code: 'SAL-20260117-005',
        customer_email: 'supply@alshifa-med.com',
        invoice_type: 'SALE',
        invoice_date: '2026-01-17 13:15:00',
        items: [
            { item_code: 'MED-002', quantity: 10 },
            { item_code: 'MED-003', quantity: 4 },
            { item_code: 'FA-002', quantity: 5 }
        ]
    },
    {
        code: 'SAL-20260121-006',
        customer_email: 'buying@carepluspharmacy.com',
        invoice_type: 'SALE',
        invoice_date: '2026-01-21 12:00:00',
        items: [
            { item_code: 'SUP-002', quantity: 8 },
            { item_code: 'SUP-003', quantity: 9 },
            { item_code: 'MED-001', quantity: 6 }
        ]
    },
    {
        code: 'SAL-20260125-007',
        customer_email: 'omar.sherif@example.com',
        invoice_type: 'SALE',
        invoice_date: '2026-01-25 18:40:00',
        items: [
            { item_code: 'MED-001', quantity: 4 },
            { item_code: 'SUP-001', quantity: 3 },
            { item_code: 'CH-001', quantity: 1 }
        ]
    },
    {
        code: 'RET-20260128-002',
        customer_email: 'salma.hassan@example.com',
        invoice_type: 'RETURN',
        invoice_date: '2026-01-28 09:50:00',
        items: [
            { item_code: 'DERM-001', quantity: 1 }
        ]
    },
    {
        code: 'SAL-20260202-008',
        customer_email: 'yara.mostafa@example.com',
        invoice_type: 'SALE',
        invoice_date: '2026-02-02 10:45:00',
        items: [
            { item_code: 'SUP-001', quantity: 6 },
            { item_code: 'SUP-003', quantity: 5 },
            { item_code: 'FA-001', quantity: 4 }
        ]
    },
    {
        code: 'SAL-20260205-009',
        customer_email: 'orders@nourclinic.com',
        invoice_type: 'SALE',
        invoice_date: '2026-02-05 15:05:00',
        items: [
            { item_code: 'MED-002', quantity: 11 },
            { item_code: 'MED-003', quantity: 6 }
        ]
    },
    {
        code: 'SAL-20260209-010',
        customer_email: 'purchases@elhayahpharmacy.com',
        invoice_type: 'SALE',
        invoice_date: '2026-02-09 11:35:00',
        items: [
            { item_code: 'FA-002', quantity: 8 },
            { item_code: 'DERM-001', quantity: 5 },
            { item_code: 'SUP-002', quantity: 4 }
        ]
    },
    {
        code: 'RET-20260211-003',
        customer_email: 'purchases@elhayahpharmacy.com',
        invoice_type: 'RETURN',
        invoice_date: '2026-02-11 10:25:00',
        items: [
            { item_code: 'FA-002', quantity: 2 },
            { item_code: 'SUP-002', quantity: 1 }
        ]
    },
    {
        code: 'SAL-20260214-011',
        customer_email: 'supply@alshifa-med.com',
        invoice_type: 'SALE',
        invoice_date: '2026-02-14 13:40:00',
        items: [
            { item_code: 'MED-001', quantity: 14 },
            { item_code: 'FA-001', quantity: 12 },
            { item_code: 'CH-001', quantity: 2 }
        ]
    },
    {
        code: 'SAL-20260218-012',
        customer_email: 'mina.adel@example.com',
        invoice_type: 'SALE',
        invoice_date: '2026-02-18 17:15:00',
        items: [
            { item_code: 'SUP-001', quantity: 4 },
            { item_code: 'DERM-001', quantity: 2 },
            { item_code: 'MED-002', quantity: 3 }
        ]
    },
    {
        code: 'SAL-20260222-013',
        customer_email: 'buying@carepluspharmacy.com',
        invoice_type: 'SALE',
        invoice_date: '2026-02-22 09:10:00',
        items: [
            { item_code: 'MED-003', quantity: 8 },
            { item_code: 'SUP-003', quantity: 12 },
            { item_code: 'FA-002', quantity: 6 }
        ]
    },
    {
        code: 'RET-20260224-004',
        customer_email: 'mina.adel@example.com',
        invoice_type: 'RETURN',
        invoice_date: '2026-02-24 12:20:00',
        items: [
            { item_code: 'SUP-001', quantity: 1 },
            { item_code: 'MED-002', quantity: 1 }
        ]
    },
    {
        code: 'SAL-20260301-014',
        customer_email: 'omar.sherif@example.com',
        invoice_type: 'SALE',
        invoice_date: '2026-03-01 16:55:00',
        items: [
            { item_code: 'MED-001', quantity: 5 },
            { item_code: 'SUP-002', quantity: 2 },
            { item_code: 'CH-001', quantity: 1 }
        ]
    },
    {
        code: 'SAL-20260303-015',
        customer_email: 'yara.mostafa@example.com',
        invoice_type: 'SALE',
        invoice_date: '2026-03-03 10:30:00',
        items: [
            { item_code: 'FA-001', quantity: 6 },
            { item_code: 'FA-002', quantity: 4 },
            { item_code: 'DERM-001', quantity: 2 }
        ]
    },
    {
        code: 'SAL-20260306-016',
        customer_email: 'salma.hassan@example.com',
        invoice_type: 'SALE',
        invoice_date: '2026-03-06 14:10:00',
        items: [
            { item_code: 'SUP-003', quantity: 7 },
            { item_code: 'SUP-001', quantity: 3 },
            { item_code: 'MED-002', quantity: 2 }
        ]
    },
    {
        code: 'RET-20260307-005',
        customer_email: 'omar.sherif@example.com',
        invoice_type: 'RETURN',
        invoice_date: '2026-03-07 11:05:00',
        items: [
            { item_code: 'CH-001', quantity: 1 }
        ]
    },
    {
        code: 'SAL-20260308-017',
        customer_email: 'orders@nourclinic.com',
        invoice_type: 'SALE',
        invoice_date: '2026-03-08 09:45:00',
        items: [
            { item_code: 'MED-003', quantity: 7 },
            { item_code: 'MED-001', quantity: 9 },
            { item_code: 'FA-001', quantity: 8 }
        ]
    },
    {
        code: 'SAL-20260310-018',
        customer_email: 'purchases@elhayahpharmacy.com',
        invoice_type: 'SALE',
        invoice_date: '2026-03-10 13:25:00',
        items: [
            { item_code: 'SUP-002', quantity: 5 },
            { item_code: 'DERM-001', quantity: 4 },
            { item_code: 'SUP-003', quantity: 6 }
        ]
    }
];

const truncateQuery = `
    TRUNCATE TABLE
        public.invoice_details,
        public.invoice_heads,
        public.stocks,
        public.items,
        public.customers
    RESTART IDENTITY CASCADE;
`;

const insertItem = async (client, item) => {
    const itemResult = await client.query(
        `
            INSERT INTO public.items (code, name, price)
            VALUES ($1, $2, $3)
            RETURNING id;
        `,
        [item.code, item.name, item.price]
    );

    const itemId = itemResult.rows[0].id;

    await client.query(
        `
            INSERT INTO public.stocks (item_id, quantity)
            VALUES ($1, $2);
        `,
        [itemId, item.opening_stock]
    );

    return itemId;
};

const insertCustomer = async (client, customer) => {
    const result = await client.query(
        `
            INSERT INTO public.customers (name, email)
            VALUES ($1, $2)
            RETURNING id;
        `,
        [customer.name, customer.email]
    );

    return result.rows[0].id;
};

const ensureSeedTablesExist = async (client) => {
    const requiredTables = ['items', 'stocks', 'customers', 'invoice_heads', 'invoice_details'];

    const result = await client.query(
        `
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
              AND table_name = ANY($1::text[]);
        `,
        [requiredTables]
    );

    if (result.rows.length !== requiredTables.length) {
        throw new Error('Database tables are missing. Run `yarn db:setup` first.');
    }
};

const buildCatalog = () => {
    const itemsByCode = new Map();

    for (const item of itemsSeed) {
        itemsByCode.set(item.code, {
            ...item,
            current_stock: item.opening_stock
        });
    }

    return itemsByCode;
};

const createInvoice = async (client, invoice, itemIdsByCode, customerIdsByEmail, itemsByCode) => {
    const customerId = customerIdsByEmail.get(invoice.customer_email);

    if (!customerId) {
        throw new Error(`Unknown customer email in seed data: ${invoice.customer_email}`);
    }

    let totalAmount = 0;
    const preparedLines = [];

    for (const line of invoice.items) {
        const item = itemsByCode.get(line.item_code);
        const itemId = itemIdsByCode.get(line.item_code);

        if (!item || !itemId) {
            throw new Error(`Unknown item code in seed data: ${line.item_code}`);
        }

        if (invoice.invoice_type === 'SALE' && item.current_stock < line.quantity) {
            throw new Error(`Insufficient stock for ${line.item_code} while seeding invoice ${invoice.code}`);
        }

        const unitPrice = Number(item.price);
        const totalPrice = unitPrice * Number(line.quantity);

        preparedLines.push({
            item_id: itemId,
            item_code: line.item_code,
            quantity: Number(line.quantity),
            unit_price: unitPrice,
            total_price: totalPrice
        });

        totalAmount += totalPrice;
    }

    const headResult = await client.query(
        `
            INSERT INTO public.invoice_heads (
                code,
                customer_id,
                invoice_type,
                total_amount,
                invoice_date
            )
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id;
        `,
        [invoice.code, customerId, invoice.invoice_type, totalAmount, invoice.invoice_date]
    );

    const invoiceId = headResult.rows[0].id;

    for (const line of preparedLines) {
        await client.query(
            `
                INSERT INTO public.invoice_details (
                    invoice_id,
                    item_id,
                    quantity,
                    unit_price,
                    total_price
                )
                VALUES ($1, $2, $3, $4, $5);
            `,
            [
                invoiceId,
                line.item_id,
                line.quantity,
                line.unit_price,
                line.total_price
            ]
        );

        const item = itemsByCode.get(line.item_code);
        item.current_stock += invoice.invoice_type === 'RETURN' ? line.quantity : -line.quantity;

        await client.query(
            `
                UPDATE public.stocks
                SET quantity = $1
                WHERE item_id = $2;
            `,
            [item.current_stock, line.item_id]
        );
    }
};

(async () => {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        await ensureSeedTablesExist(client);
        await client.query(truncateQuery);

        const itemsByCode = buildCatalog();
        const itemIdsByCode = new Map();
        const customerIdsByEmail = new Map();

        for (const item of itemsSeed) {
            const itemId = await insertItem(client, item);
            itemIdsByCode.set(item.code, itemId);
        }

        for (const customer of customersSeed) {
            const customerId = await insertCustomer(client, customer);
            customerIdsByEmail.set(customer.email, customerId);
        }

        for (const invoice of invoicesSeed) {
            await createInvoice(client, invoice, itemIdsByCode, customerIdsByEmail, itemsByCode);
        }

        await client.query('COMMIT');

        const saleCount = invoicesSeed.filter((invoice) => invoice.invoice_type === 'SALE').length;
        const returnCount = invoicesSeed.filter((invoice) => invoice.invoice_type === 'RETURN').length;

        console.log(
            `Seed completed: ${itemsSeed.length} items, ${customersSeed.length} customers, ${saleCount} sales invoices, ${returnCount} return invoices.`
        );
    } catch (error) {
        await client.query('ROLLBACK');
        console.error(`Seed failed: ${error.message}`);
        process.exitCode = 1;
    } finally {
        client.release();
        await pool.end();
    }
})();
