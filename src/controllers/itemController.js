import { getAllItemsService, getItemByIdService, createItemService, updateItemService } from '../services/itemService.js';

const getAllItems = async (req, res, next) => {
    try {
        const items = await getAllItemsService();

        res.status(200).json({
            success: true,
            data: items
        });
    } catch (error) {
        next(error);
    }
};

const getItemById = async (req, res, next) => {
    try {
        const item = await getItemByIdService(Number(req.params.id));

        res.status(200).json({
            success: true,
            data: item
        });
    } catch (error) {
        next(error);
    }
};

const createItem = async (req, res, next) => {
    try {
        const item = await createItemService(req.body);

        res.status(201).json({
            success: true,
            message: 'Item created successfully',
            data: item
        });
    } catch (error) {
        next(error);
    }
};

const updateItem = async (req, res, next) => {
    try {
        const item = await updateItemService(Number(req.params.id), req.body);

        res.status(200).json({
            success: true,
            message: 'Item updated successfully',
            data: item
        });
    } catch (error) {
        next(error);
    }
};

export { getAllItems, getItemById, createItem, updateItem };