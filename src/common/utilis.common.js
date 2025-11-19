// Utility functions: hash/compare password and generate JWT token

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

export const hashPassword = async (plain) => {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(plain, salt);
};

export const comparePassword = async (plain, hashed) => {
    return bcrypt.compare(plain, hashed);
};

export const generateToken = (user) => {
    // token includes user id and email, expires in 7 days
    return jwt.sign(
        { id: user._id, email: user.email },
        config.jwtSecret,
        { expiresIn: "7d" }
    );
};
