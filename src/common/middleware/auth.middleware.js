import jwt from "jsonwebtoken";
import { config } from "../../config/config.js";
import { UnauthorizedError } from "../error-definition.common.js";

export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new UnauthorizedError("No token provided"));
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, config.jwtSecret);
        req.user = decoded;
        next();
    } catch (err) {
        next(new UnauthorizedError("Invalid or expired token"));
    }
};
