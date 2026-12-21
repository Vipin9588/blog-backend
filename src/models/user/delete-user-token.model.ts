import prisma from "#/config/prisma.js";
import { Prisma } from "#/generated/prisma/client.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
import { verifyPassword } from "#/helpers/password.helper.js";
const deleteRefreshToken = async (user: number, jti_id: string, token: string) => {

    if (!jti_id || typeof jti_id !== "string") {
        throw new AppError(401, "Invalid or expired session");
    }

    try {
        const refreshToken = await prisma.refresh_tokens.findFirst({
            where: {
                jti: jti_id,
                user_id: user
            }
        });

        if (!refreshToken) return;

        const isValid = await verifyPassword(token, refreshToken?.token);

        if (!isValid) {
             throw new AppError(401, "Invalid or expired session");
        }

        const deleted = await prisma.refresh_tokens.delete({
            where: {
                jti: jti_id,
                user_id: user
            }
        })

        return deleted;

    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
             throw new AppError(401, "Invalid or expired session");
        }
        throw error;
    }
}

export { deleteRefreshToken };