import { getAllCustomersService, getCustomerByIdService, addNewCustomerService } from '../services/customerService.js';

const getAllCustomers = async (req, res, next) => {
    try {
        const customers = await getAllCustomersService();

        res.status(200).json({
            success: true,
            data: customers
        });
    } catch (error) {
        next(error);
    }
};

const getCustomerById = async (req, res, next) => {
    try {
        const customer = await getCustomerByIdService(Number(req.params.id));

        res.status(200).json({
            success: true,
            data: customer
        });
    } catch (error) {
        next(error);
    }
};

const addNewCustomer = async (req, res, next) => {
    try {
        const customer = await addNewCustomerService(req.body);

        res.status(201).json({
            success: true,
            message: 'Customer created successfully',
            data: customer
        });
    } catch (error) {
        next(error);
    }
};

export { getAllCustomers, getCustomerById, addNewCustomer };