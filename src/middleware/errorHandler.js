const errorHandler = (err, req, res, next) => {
    // PostgreSQL unique violation
    if (err.code === '23505') {
        return res.status(409).json({
            success: false,
            message: 'Duplicate value violates unique constraint',
            details: err.detail || err.message
        });
    }

    // PostgreSQL not null violation
    if (err.code === '23502') {
        return res.status(400).json({
            success: false,
            message: 'Required field is missing',
            details: err.detail || err.message
        });
    }

    // PostgreSQL foreign key violation
    if (err.code === '23503') {
        return res.status(400).json({
            success: false,
            message: 'Foreign key constraint failed',
            details: err.detail || err.message
        });
    }

    // PostgreSQL check constraint violation
    if (err.code === '23514') {
        return res.status(400).json({
            success: false,
            message: 'Check constraint failed',
            details: err.detail || err.message
        });
    }

    // Operational custom error
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            success: false,
            status: err.status,
            message: err.message
        });
    }

    // Unexpected error
    console.error('Unexpected Error:', err);

    return res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
};

export default errorHandler;