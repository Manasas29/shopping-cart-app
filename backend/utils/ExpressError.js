class ExpressError extends Error {
    constructor(statusCode, message) {
        super(message);  // Pass message to base Error constructor
        this.statusCode = statusCode;
        this.name = 'ExpressError';  // Set error name explicitly
        Error.captureStackTrace(this, this.constructor);  // Optional: improves stack trace
    }
}

module.exports = ExpressError;
