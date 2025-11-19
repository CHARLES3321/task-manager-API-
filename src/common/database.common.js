import mongoose from "mongoose";
import { config } from "../config/config.js";

export const connectToDatabase = async () => {
    try {
        await mongoose.connect(config.mongoURI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};
