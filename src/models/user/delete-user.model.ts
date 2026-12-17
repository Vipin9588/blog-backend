import prisma from "#/config/prisma.js";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";

const deleteUser = async (user_id: number) => {

    if (!user_id && user_id <= 0) {
        throw new AppError(400, "Invalid user ID");
    }

    try {
        const response = await prisma.users.delete({
            where: {
                id: user_id 
            }
        })
        return true
    } catch (error) {
        if (error instanceof PrismaClientKnownRequestError && error.code === "P2025") {
            throw new AppError(404, "User not found")
        }
        throw new AppError(500, "Internal server error");
    }
}

export { deleteUser }