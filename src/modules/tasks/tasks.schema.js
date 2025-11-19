export const validateTask = (body) => {
    if (!body.title) {
        return "Task title is required";
    }
    return null;
};
