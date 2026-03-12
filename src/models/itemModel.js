import { pool } from '../config/db.js';

const getAllItems = async ({ page, limit, offset, search = '', paginate = true } = {}) => {
    const params = [];
    const conditions = [];
    const normalizedSearch = search.trim();

    if (normalizedSearch) {
        params.push(`%${normalizedSearch}%`);
        conditions.push(`(i.code ILIKE $${params.length} OR i.name ILIKE $${params.length})`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const baseQuery = `
        SELECT
            i.id,
            i.code,
            i.name,
            i.price,
            i.created_at,
            i.updated_at,
            s.quantity AS stock
        FROM items i
        INNER JOIN stocks s ON s.item_id = i.id
        ${whereClause}
    `;

    const orderClause = 'ORDER BY i.id ASC';

    if (!paginate) {
        const result = await pool.query(`
            ${baseQuery}
            ${orderClause};
        `, params);

        return {
            rows: result.rows,
            total: result.rows.length
        };
    }

    const countResult = await pool.query(`
        SELECT COUNT(*)::int AS total
        FROM items i
        INNER JOIN stocks s ON s.item_id = i.id
        ${whereClause};
    `, params);

    const paginatedParams = [...params, limit, offset];
    const result = await pool.query(`
        ${baseQuery}
        ${orderClause}
        LIMIT $${paginatedParams.length - 1}
        OFFSET $${paginatedParams.length};
    `, paginatedParams);

    return {
        rows: result.rows,
        total: countResult.rows[0]?.total ?? 0
    };
};

const getItemById = async (id) => {
    const query = `
        SELECT
            i.id,
            i.code,
            i.name,
            i.price,
            i.created_at,
            i.updated_at,
            s.quantity AS stock
        FROM items i
        INNER JOIN stocks s ON s.item_id = i.id
        WHERE i.id = $1
        LIMIT 1;
    `;

    const result = await pool.query(query, [id]);
    return result.rows[0];
};

const getItemByCode = async (code) => {
    const query = `
        SELECT *
        FROM items
        WHERE code = $1;
    `;

    const result = await pool.query(query, [code]);
    return result.rows[0];
};

const createItem = async ({ code, name, price }, client = pool) => {
    const query = `
        INSERT INTO items (code, name, price)
        VALUES ($1, $2, $3)
        RETURNING *;
    `;

    const values = [code, name, price];
    const result = await client.query(query, values);
    return result.rows[0];
};

const updateItem = async (id, updates, client = pool) => {
    const fields = [];
    const values = [];
    let index = 1;

    for (const [key, value] of Object.entries(updates)) {
        fields.push(`${key} = $${index}`);
        values.push(value);
        index++;
    }

    values.push(id);

    const query = `
        UPDATE items
        SET ${fields.join(', ')}
        WHERE id = $${index}
        RETURNING *;
    `;

    const result = await client.query(query, values);
    return result.rows[0];
};

export { getAllItems, getItemById, getItemByCode, createItem, updateItem };
