import {  getTotalSales, getTotalReturns, getSalesByItem, getSalesByCustomer } from '../models/reportModel.js';

const getTotalSalesService = async () => {
    return await getTotalSales();
};

const getTotalReturnsService = async () => {
    return await getTotalReturns();
};

const getSalesByItemService = async ({ itemId, limit }) => {
    return await getSalesByItem({ itemId, limit });
};

const getSalesByCustomerService = async ({ from, to, customerId, limit }) => {
    return await getSalesByCustomer({ from, to, customerId, limit });
};

export { getTotalSalesService, getTotalReturnsService, getSalesByItemService, getSalesByCustomerService };
