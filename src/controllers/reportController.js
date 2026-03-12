import {  getTotalSalesService, getTotalReturnsService, getSalesByItemService, getSalesByCustomerService } from '../services/reportService.js';
import { DEFAULT_LIMIT } from '../utils/pagination.js';

const getTotalSales = async (req, res, next) => {
    try {
        const report = await getTotalSalesService();
        res.status(200).json({ success: true, data: report });
    } catch (error) {
        next(error);
    }
};

const getTotalReturns = async (req, res, next) => {
    try {
        const report = await getTotalReturnsService();
        res.status(200).json({ success: true, data: report });
    } catch (error) {
        next(error);
    }
};

const getSalesByItem = async (req, res, next) => {
    try {
        const { item_id } = req.query;
        const report = await getSalesByItemService({
            itemId: item_id,
            limit: DEFAULT_LIMIT
        });
        res.status(200).json({ success: true, data: report });
    } catch (error) {
        next(error);
    }
};

const getSalesByCustomer = async (req, res, next) => {
    try {
        const { from, to, customer_id } = req.query;
        const report = await getSalesByCustomerService({
            from,
            to,
            customerId: customer_id,
            limit: DEFAULT_LIMIT
        });
        res.status(200).json({ success: true, data: report });
    } catch (error) {
        next(error);
    }
};

export { getTotalSales, getTotalReturns, getSalesByItem, getSalesByCustomer };
