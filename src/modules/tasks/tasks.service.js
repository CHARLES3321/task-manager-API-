import { Task } from "./tasks.model.js";
import { NotFoundError } from "../../common/error-definition.common.js";

export const createTask = async (data, userId) => {
    const task = await Task.create({
        title: data.title,
        description: data.description,
        userId: userId,
    });

    return task;
};

export const getUserTasks = async (userId) => {
    const tasks = await Task.find({ userId });
    return tasks;
};

export const getTaskById = async (taskId, userId) => {
    const task = await Task.findOne({ _id: taskId, userId });

    if (!task) {
        throw new NotFoundError("Task not found");
    }

    return task;
};

export const updateTask = async (taskId, userId, data) => {
    const task = await Task.findOneAndUpdate(
        { _id: taskId, userId },
        data,
        { new: true }
    );

    if (!task) {
        throw new NotFoundError("Task not found");
    }

    return task;
};

export const deleteTask = async (taskId, userId) => {
    const deleted = await Task.findOneAndDelete({ _id: taskId, userId });

    if (!deleted) {
        throw new NotFoundError("Task not found");
    }

    return deleted;
};
