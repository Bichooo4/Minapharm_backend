import { pool } from '../config/db.js';
import Conflict from '../errors/Conflict.js';
import NotFound from '../errors/NotFound.js';
import { getAllItems, getItemById, getItemByCode, createItem, updateItem } from '../models/itemModel.js';
import { createStock, getStockByItemId, updateStockQuantity } from '../models/stockModel.js';
import { buildPaginationMeta } from '../utils/pagination.js';

const getAllItemsService = async ({ page, limit, offset, search, paginate }) => {
    const { rows, total } = await getAllItems({ page, limit, offset, search, paginate });

    return {
        items: rows,
        pagination: paginate
            ? buildPaginationMeta({
                page,
                limit,
                total
            })
            : null
    };
};

const getItemByIdService = async (id) => {
    const item = await getItemById(id);

    if (!item) {
        throw new NotFound('Item not found');
    }

    return item;
};

const createItemService = async ({ code, name, price, stock }) => {
    const existingItem = await getItemByCode(code);

    if (existingItem) {
        throw new Conflict('Item code already exists');
    }

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const item = await createItem({ code, name, price }, client);

        await createStock({
            item_id: item.id,
            quantity: Number(stock)
        }, client);

        await client.query('COMMIT');

        return await getItemById(item.id);
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

const updateItemService = async (id, payload) => {
    const existingItem = await getItemById(id);
    if (!existingItem) throw new NotFound('Item not found');

    if (payload.code && payload.code !== existingItem.code) {
        const itemWithSameCode = await getItemByCode(payload.code);
        if (itemWithSameCode) throw new Conflict('Item code already exists');
    }

    const updates = Object.fromEntries(
        ['code', 'name', 'price']
            .filter(key => payload[key] !== undefined)
            .map(key => [key, payload[key]])
    );

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        if (Object.keys(updates).length > 0) {
            const updatedItem = await updateItem(id, updates, client);
            if (!updatedItem) throw new NotFound('Failed to update item');
        }

        if (payload.stock !== undefined) {
            const stockRow = await getStockByItemId(id, client);
            const quantity = Number(payload.stock);

            if (!stockRow) {
                await createStock({ item_id: id, quantity }, client);
            } else {
                await updateStockQuantity(id, quantity, client);
            }
        }

        await client.query('COMMIT');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }

    return await getItemById(id);
};

export { getAllItemsService, getItemByIdService, createItemService, updateItemService };
