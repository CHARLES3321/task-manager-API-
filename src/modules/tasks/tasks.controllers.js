import { validateTask } from "./tasks.schema.js";
import {
    createTask,
    getUserTasks,
    getTaskById,
    updateTask,
    deleteTask,
} from "./tasks.service.js";
import { ValidationError } from "../../common/error-definition.common.js";

export const createTaskController = async (req, res, next) => {
    try {
        const error = validateTask(req.body);
        if (error) throw new ValidationError(error);

        const task = await createTask(req.body, req.user.id);

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task,
        });
    } catch (err) {
        next(err);
    }
};

export const getUserTasksController = async (req, res, next) => {
    try {
        const tasks = await getUserTasks(req.user.id);

        res.json({
            success: true,
            data: tasks,
        });
    } catch (err) {
        next(err);
    }
};

export const getTaskByIdController = async (req, res, next) => {
    try {
        const task = await getTaskById(req.params.id, req.user.id);

        res.json({
            success: true,
            data: task,
        });
    } catch (err) {
        next(err);
    }
};

export const updateTaskController = async (req, res, next) => {
    try {
        const task = await updateTask(req.params.id, req.user.id, req.body);

        res.json({
            success: true,
            message: "Task updated successfully",
            data: task,
        });
    } catch (err) {
        next(err);
    }
};

export const deleteTaskController = async (req, res, next) => {
    try {
        const task = await deleteTask(req.params.id, req.user.id);

        res.json({
            success: true,
            message: "Task deleted successfully",
            data: task,
        });
    } catch (err) {
        next(err);
    }
};
