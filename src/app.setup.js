import express from "express";
import routes from "./modules/routes.js";

export const createApp = () => {
    const app = express();

    // Allows us to read JSON request bodies
    app.use(express.json());

    // Main API routes
    app.use("/api", routes);

    // Simple error handler
    app.use((err, req, res, next) => {
        console.log("Error:", err.message);

        res.status(err.status || 500).json({
            success: false,
            message: err.message || "Server Error",
        });
    });

    return app;
};
