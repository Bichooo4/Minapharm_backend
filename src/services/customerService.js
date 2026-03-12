import BadRequest from '../errors/BadRequest.js';
import Conflict from '../errors/Conflict.js';
import NotFound from '../errors/NotFound.js';
import { getAllCustomers, getCustomerById, getCustomerByEmail, createCustomer } from '../models/customerModel.js';

const getAllCustomersService = async () => {
    return await getAllCustomers();
};

const getCustomerByIdService = async (id) => {
    const customer = await getCustomerById(id);

    if (!customer) {
        throw new NotFound('Customer not found');
    }

    return customer;
};

const addNewCustomerService = async ({ name, email }) => {
    name = name.trim();
    email = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email) {
        throw new BadRequest('Customer name & email are required');
    }

    if (!emailRegex.test(email)) {
        throw new BadRequest('Invalid email format');
    }

    if (await getCustomerByEmail(email)) {
        throw new Conflict('Customer email already exists');
    }

    return createCustomer({
        name,
        email
    });
};

export { getAllCustomersService, getCustomerByIdService, addNewCustomerService };