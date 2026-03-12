import { pool } from '../config/db.js';

const getAllCustomers = async () => {
    const query = `
        SELECT id, name, email FROM customers;
    `;

    const result = await pool.query(query);
    return result.rows;
};

const getCustomerById = async (id) => {
    const query = `
        SELECT id, name, email FROM customers WHERE id = $1;
    `;

    const result = await pool.query(query, [id]);
    return result.rows[0];
};

const getCustomerByEmail = async (email) => {
    const query = `
        SELECT id, name, email
        FROM customers
        WHERE email = $1;
    `;

    const result = await pool.query(query, [email]);
    return result.rows[0];
};

const createCustomer = async ({ name, email }, client = pool) => {
    const query = `
        INSERT INTO customers (name, email)
        VALUES ($1, $2)
        RETURNING *;
    `;

    const result = await client.query(query, [name, email]);
    return result.rows[0];
};

export { getAllCustomers, getCustomerById, getCustomerByEmail, createCustomer };