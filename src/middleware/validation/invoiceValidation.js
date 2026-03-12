import * as yup from 'yup';
import BadRequest from '../../errors/BadRequest.js';

const invoiceItemSchema = yup.object().shape({
    item_id: yup
        .number()
        .typeError('Item ID must be a number')
        .integer('Item ID must be an integer')
        .positive('Item ID must be positive')
        .required('Item ID is required'),

    quantity: yup
        .number()
        .typeError('Quantity must be a number')
        .integer('Quantity must be an integer')
        .positive('Quantity must be greater than 0')
        .required('Quantity is required')
});

const invoiceSchema = yup.object().shape({
    code: yup
        .string()
        .trim()
        .max(30, 'Invoice code must not exceed 30 characters')
        .nullable(),

    customer_id: yup
        .number()
        .typeError('Customer ID must be a number')
        .integer('Customer ID must be an integer')
        .positive('Customer ID must be positive')
        .required('Customer ID is required'),

    invoice_date: yup
        .date()
        .typeError('Invoice date must be a valid date')
        .nullable(),

    invoice_type: yup
        .string()
        .oneOf(['SALE', 'RETURN'], 'Invoice type must be either SALE or RETURN')
        .required('Invoice type is required'),

    items: yup
        .array()
        .of(invoiceItemSchema)
        .min(1, 'Invoice must contain at least one item')
        .test(
            'unique-item-id',
            'Invoice cannot contain duplicate items',
            (items = []) => {
                const itemIds = items.map((item) => item.item_id);
                return new Set(itemIds).size === itemIds.length;
            }
        )
        .required('Invoice items are required')
});

const validateInvoiceCreate = async (req, res, next) => {
    try {
        const validatedBody = await invoiceSchema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        });

        req.body = validatedBody;
        next();
    } catch (error) {
        if (error instanceof yup.ValidationError) {
            return next(new BadRequest(error.errors.join(', ')));
        }
        next(error);
    }
};

export { validateInvoiceCreate };