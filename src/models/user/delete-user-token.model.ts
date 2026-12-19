import prisma from "#/config/prisma.js";
import { Prisma } from "#/generated/prisma/client.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
const deleteRefreshToken = async (jti_id: string) => {

    if (!jti_id || typeof jti_id !== "string") {
         throw new AppError(400, "Invalid refresh token ID");
    }

    try {
        const deleted = await prisma.refresh_tokens.delete({
            where: {
                jti: jti_id
            }
        })

        return deleted;

    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            throw new AppError(404, "Refresh token not found");;
        }
        throw error;
    }
}

export {deleteRefreshToken};