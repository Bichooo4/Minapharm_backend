const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 5;
const MAX_LIMIT = 100;

const parsePositiveInteger = (value, fallback) => {
    const parsedValue = Number.parseInt(value, 10);

    if (!Number.isInteger(parsedValue) || parsedValue < 1) {
        return fallback;
    }

    return parsedValue;
};

const parsePaginationParams = (query, defaults = {}) => {
    const page = parsePositiveInteger(query.page, defaults.page ?? DEFAULT_PAGE);
    const limit = Math.min(
        parsePositiveInteger(query.limit, defaults.limit ?? DEFAULT_LIMIT),
        defaults.maxLimit ?? MAX_LIMIT
    );

    return {
        page,
        limit,
        offset: (page - 1) * limit
    };
};

const buildPaginationMeta = ({ page, limit, total }) => {
    const normalizedTotal = Number(total) || 0;
    const totalPages = normalizedTotal === 0 ? 0 : Math.ceil(normalizedTotal / limit);

    return {
        page,
        limit,
        total: normalizedTotal,
        totalPages,
        hasPreviousPage: page > 1,
        hasNextPage: page < totalPages
    };
};

export { DEFAULT_LIMIT, parsePaginationParams, buildPaginationMeta };
