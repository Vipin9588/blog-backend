import { Request, Response, NextFunction } from "express";
import { Role } from "#/type/user/user.type.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";

export const allowRole = (...allow: Role[]) => {

    return (req: Request, res: Response, next: NextFunction) => {

        if (!req.user) {
            return next(
                new AppError(401, "Authentication required")
            );
        }

        if (!allow.includes(req.user.role)) {
            return next(
                new AppError(403, "Permission denied")
            );
        }

        next();
    };
};