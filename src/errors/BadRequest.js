import AppError from './AppError.js';

class BadRequest extends AppError {
    constructor(message = 'Bad request') {
        super(message, 400);
    }
}

export default BadRequest;