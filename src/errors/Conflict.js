import AppError from './AppError.js';

class Conflict extends AppError {
    constructor(message = 'Conflict error') {
        super(message, 409);
    }
}

export default Conflict;