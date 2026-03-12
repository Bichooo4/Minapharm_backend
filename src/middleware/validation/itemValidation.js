import * as yup from 'yup';
import BadRequest from '../../errors/BadRequest.js';

const itemCreateSchema = yup.object().shape({
    code: yup
        .string()
        .trim()
        .min(1, 'Item code cannot be empty')
        .max(50, 'Item code must not exceed 50 characters')
        .required('Item code is required'),

    name: yup
        .string()
        .trim()
        .min(2, 'Item name must be at least 2 characters')
        .max(150, 'Item name must not exceed 150 characters')
        .required('Item name is required'),

    price: yup
        .number()
        .typeError('Price must be a number')
        .min(0, 'Price cannot be negative')
        .required('Price is required'),

    stock: yup
        .number()
        .typeError('Stock must be a number')
        .integer('Stock must be an integer')
        .min(0, 'Stock cannot be negative')
        .required('Stock is required')
});

const itemPatchSchema = yup.object().shape({
    code: yup
        .string()
        .trim()
        .min(1, 'Item code cannot be empty')
        .max(50, 'Item code must not exceed 50 characters'),

    name: yup
        .string()
        .trim()
        .min(2, 'Item name must be at least 2 characters')
        .max(150, 'Item name must not exceed 150 characters'),

    price: yup
        .number()
        .typeError('Price must be a number')
        .min(0, 'Price cannot be negative'),

    stock: yup
        .number()
        .typeError('Stock must be a number')
        .integer('Stock must be an integer')
        .min(0, 'Stock cannot be negative')
});

const validateItemCreate = async (req, res, next) => {
    try {
        const validatedBody = await itemCreateSchema.validate(req.body, {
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

const validateItemPatch = async (req, res, next) => {
    try {
        const validatedBody = await itemPatchSchema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        });

        if (Object.keys(validatedBody).length === 0) {
            return next(new BadRequest('At least one valid field is required for item update'));
        }

        req.body = validatedBody;
        next();
    } catch (error) {
        if (error instanceof yup.ValidationError) {
            return next(new BadRequest(error.errors.join(', ')));
        }
        next(error);
    }
};

export { validateItemCreate, validateItemPatch };