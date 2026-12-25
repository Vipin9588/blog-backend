import prisma from "#/config/prisma.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";

interface RotateRefreshInput {
    user_id: number;
    old_jti: string;
    new_jti: string;
    new_token: string;
    expires_at: Date;
}

const rotateRefreshToken = async (data: RotateRefreshInput) => {

    return await prisma.$transaction(async (tx) => {

        // Delete old refresh token.
        const deleted = await tx.refresh_tokens.deleteMany({
            where: {
                user_id: data.user_id,
                jti: data.old_jti
            }
        });

        // Ensure only one request can consume the old token.
        if (deleted.count !== 1) {
            throw new AppError(401, "Refresh token already used");
        }

        // Insert new refresh token.
        const newRefresh = await tx.refresh_tokens.create({
            data: {
                user_id: data.user_id,
                jti: data.new_jti,
                token: data.new_token,
                expires_at: data.expires_at
            }
        });

        return newRefresh;
    });
};

export { rotateRefreshToken };