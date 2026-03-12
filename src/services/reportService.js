import {  getTotalSales, getTotalReturns, getSalesByItem, getSalesByCustomer } from '../models/reportModel.js';

const getTotalSalesService = async () => {
    return await getTotalSales();
};

const getTotalReturnsService = async () => {
    return await getTotalReturns();
};

const getSalesByItemService = async (itemId) => {
    return await getSalesByItem(itemId);
};

const getSalesByCustomerService = async (from, to) => {
    return await getSalesByCustomer(from, to);
};

export { getTotalSalesService, getTotalReturnsService, getSalesByItemService, getSalesByCustomerService };