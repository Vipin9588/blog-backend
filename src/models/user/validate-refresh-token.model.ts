import prisma from "#/config/prisma.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
import {verify } from '@node-rs/argon2';


interface RefreshPayload {
    sub: string;
    jti: string;
}

const validateRefreshToken = async (
    payload: RefreshPayload,
    presentedToken: string
) => {

    // 1. Find the refresh token using jti and user ID.
    const findRefresh = await prisma.refresh_tokens.findFirst({
        where: {
            user_id: Number(payload.sub),
            jti: payload.jti
        }
    });

    if (!findRefresh) {
        throw new AppError(401, "Invalid refresh token");
    }

    if (new Date() > findRefresh.expires_at) {
        throw new AppError(401, "Refresh token expired");
    }

    const isValid = await verify(
        findRefresh.token,
        presentedToken
    );

    if (!isValid) {
        throw new AppError(401, "Invalid refresh token");
    }

    return findRefresh;
};

export { validateRefreshToken };