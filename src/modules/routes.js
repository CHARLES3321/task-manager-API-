import express from "express";
import { register, login } from "./auth/auth.controllers.js";
import { authMiddleware } from "../common/middleware/auth.middleware.js";
import {
    createTaskController,
    getUserTasksController,
    getTaskByIdController,
    updateTaskController,
    deleteTaskController,
} from "./tasks/tasks.controllers.js";

const router = express.Router();

// Auth routes
router.post("/auth/register", register);
router.post("/auth/login", login);

// Task routes (protected)
router.post("/tasks", authMiddleware, createTaskController);
router.get("/tasks", authMiddleware, getUserTasksController);
router.get("/tasks/:id", authMiddleware, getTaskByIdController);
router.put("/tasks/:id", authMiddleware, updateTaskController);
router.delete("/tasks/:id", authMiddleware, deleteTaskController);

export default router;
