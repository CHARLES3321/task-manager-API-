import { User } from "../users/users.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../../config/config.js";
import { ValidationError, UnauthorizedError } from "../../common/error-definition.common.js";

// Generate a JWT token using only the userId
export const generateToken = (userId) => {
    return jwt.sign({ id: userId }, config.jwtSecret, {
        expiresIn: "7d",
    });
};

// Register new user and return user + token
export const registerUser = async (userData) => {
    const { name, email, password } = userData;

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new ValidationError("Email already exists");
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });

    // Generate token
    const token = generateToken(user._id);

    return { user, token };
};

// Login user and return user + token
export const loginUser = async (email, password) => {
    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
        throw new UnauthorizedError("Invalid email or password");
    }

    // Compare passwords using bcrypt
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new UnauthorizedError("Invalid email or password");
    }

    // Generate token
    const token = generateToken(user._id);

    return { user, token };
};
