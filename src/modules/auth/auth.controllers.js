import { validateRegister, validateLogin } from "./auth.schema.js";
import { registerUser, loginUser } from "./auth.service.js";
import { ValidationError } from "../../common/error-definition.common.js";

export const register = async (req, res, next) => {
    try {
        const error = validateRegister(req.body);
        if (error) throw new ValidationError(error);

        const result = await registerUser(req.body); // returns { user, token }

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

export const login = async (req, res, next) => {
    try {
        const error = validateLogin(req.body);
        if (error) throw new ValidationError(error);

        const { email, password } = req.body;

        const result = await loginUser(email, password); // returns { user, token }

        res.json({
            success: true,
            message: "Login successful",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};
