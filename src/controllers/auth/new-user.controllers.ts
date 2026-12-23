import { Request, Response, NextFunction } from "express";
import { newUser } from "#/models/user/new-user.model.js";
import { hasingPassword } from "#/helpers/password.helper.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
import AppResponse from "#/helpers/Response_helper/custom-responseFn.helper.js";

const createUserController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        // Extract only allowed fields
        const { email, password, name, username } = req.body;

        // Validate required fields
        if (
            !email ||
            !password ||
            !name ||
            !username
        ) {
            throw new AppError(400, "All fields are required.");
        }

        // Normalize input
        const normalizedEmail = email.trim().toLowerCase();
        const normalizedUsername = username.trim().toLowerCase();

        // Hash password
        const password_hash = await hasingPassword(password);

        // Pass only expected fields to model
        const createdUser = await newUser({
            email: normalizedEmail,
            password_hash,
            name: name.trim(),
            username: normalizedUsername
        });

        return AppResponse(
            res,
            201,
            "User created successfully",
            createdUser
        );

    } catch (error) {
        next(error);
    }
};

export { createUserController };