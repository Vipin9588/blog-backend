import { Prisma } from "#/generated/prisma/client.js";
import AppError from "./Custom-error-class.helper.js";

const handlePrismaError = (error: unknown): never => {

    if (error instanceof Prisma.PrismaClientKnownRequestError) {

        switch (error.code) {

            case "P2002":
                throw new AppError(409, "Record already exists");

            case "P2003":
                throw new AppError(400, "Invalid related record");

            case "P2025":
                throw new AppError(404, "Blog not found");

            case "P2011":
                throw new AppError(400, "Required field cannot be null");

            default:
                throw new AppError(500, "Database operation failed");
        }
    }

    if (error instanceof Prisma.PrismaClientInitializationError) {
        throw new AppError(503, "Database service unavailable");
    }

    throw error;
};

export default handlePrismaError;