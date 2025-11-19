export const validateRegister = (body) => {
    if (!body.name || !body.email || !body.password) {
        return "Name, email and password are required";
    }
    return null;
};

export const validateLogin = (body) => {
    if (!body.email || !body.password) {
        return "Email and password are required";
    }
    return null;
};
