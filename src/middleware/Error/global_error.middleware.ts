import type { Request, Response, NextFunction } from "express";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";

const GlobalMiddleware = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    console.error("Error:", err);

    let statusCode = 500;
    let message = "Internal Server Error";

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};

export default GlobalMiddleware;