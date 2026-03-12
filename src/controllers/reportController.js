import {  getTotalSalesService, getTotalReturnsService, getSalesByItemService, getSalesByCustomerService } from '../services/reportService.js';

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
        const report = await getSalesByItemService(item_id);
        res.status(200).json({ success: true, data: report });
    } catch (error) {
        next(error);
    }
};

const getSalesByCustomer = async (req, res, next) => {
    try {
        const { from, to } = req.query; 
        const report = await getSalesByCustomerService(from, to);
        res.status(200).json({ success: true, data: report });
    } catch (error) {
        next(error);
    }
};

export { getTotalSales, getTotalReturns, getSalesByItem, getSalesByCustomer };