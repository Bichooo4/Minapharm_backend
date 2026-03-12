import { pool } from '../config/db.js';
import BadRequest from '../errors/BadRequest.js';

const getStockByItemId = async (itemId, client = pool) => {
    const query = `
        SELECT *
        FROM stocks
        WHERE item_id = $1;
    `;

    const result = await client.query(query, [itemId]);
    return result.rows[0];
};

const createStock = async ({ item_id, quantity }, client = pool) => {
    const query = `
        INSERT INTO stocks (item_id, quantity)
        VALUES ($1, $2)
        RETURNING *;
    `;

    const result = await client.query(query, [item_id, quantity]);
    return result.rows[0];
};

const updateStockQuantity = async (itemId, quantity, client = pool) => {
    const query = `
        UPDATE stocks
        SET quantity = $1
        WHERE item_id = $2
        RETURNING *;
    `;

    const result = await client.query(query, [quantity, itemId]);
    return result.rows[0];
};

const incrementStock = async (itemId, amount, client = pool) => {
    const query = `
        UPDATE stocks
        SET quantity = quantity + $1
        WHERE item_id = $2
        RETURNING *;
    `;

    const result = await client.query(query, [amount, itemId]);
    return result.rows[0];
};

const decrementStock = async (itemId, amount, client = pool) => {
    const query = `
        UPDATE stocks
        SET quantity = quantity - $1
        WHERE item_id = $2
          AND quantity >= $1
        RETURNING *;
    `;

    const result = await client.query(query, [amount, itemId]);

    if (result.rows.length === 0) {
        throw new BadRequest(`Insufficient stock for item ${itemId}`);
    }

    return result.rows[0];
};

export { getStockByItemId, createStock, updateStockQuantity, incrementStock, decrementStock };