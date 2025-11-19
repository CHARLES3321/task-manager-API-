export class NotFoundError extends Error {
    constructor(message = "Resource not found") {
        super(message);
        this.name = "NotFoundError";
        this.status = 404;
    }
}

export class ValidationError extends Error {
    constructor(message = "Validation failed") {
        super(message);
        this.name = "ValidationError";
        this.status = 400;
    }
}

export class UnauthorizedError extends Error {
    constructor(message = "Unauthorized Access") {
        super(message);
        this.name = "UnauthorizedError";
        this.status = 401;
    }
}
