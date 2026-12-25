import { Request, Response, NextFunction } from "express";

import {
    refreshTokenGenrate,
    tokenGenerator,
    tokenVerification
} from "#/helpers/jwt.helper.js";

import { v4 as uuid4 } from "uuid";
import { hasingPassword } from "#/helpers/password.helper.js";

import { validateRefreshToken } from "#/models/user/validate-refresh-token.model.js";
import { refreshPayload } from "#/type/user/user.type.js";
import { rotateRefreshToken } from "#/models/user/rotate-refresh-token.model.js";

import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
import AppResponse from "#/helpers/Response_helper/custom-responseFn.helper.js";
import prisma from "#/config/prisma.js";
import { env } from "#/config/env.js";

const refreshUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userRefreshToken = req.cookies?.refreshToken;

        if (!userRefreshToken) {
            throw new AppError(401, "Refresh token not found");
        }

        const payload:refreshPayload = tokenVerification(userRefreshToken);

        if (
            !payload ||
            !payload.sub ||
            !payload.jti
        ) {
            throw new AppError(401, "Invalid refresh token");
        }

        const user_id = Number(payload.sub);
        const old_jti = payload.jti;

        if (
            !Number.isSafeInteger(user_id) ||
            user_id <= 0 ||
            typeof old_jti !== "string"
        ) {
            throw new AppError(401, "Invalid refresh token payload");
        }

        const storedToken = await validateRefreshToken(
            {
                sub: user_id.toString(),
                jti: old_jti
            },
            userRefreshToken
        );

        const user = await prisma.users.findUnique({
            where: {
                id: user_id
            },
            select: {
                id: true,
                email: true,
                roles: {
                    select: {
                        role_name: true
                    }
                }
            }
        });

        if (!user) {
            throw new AppError(401, "User not found");
        }

        const accessPayload = {
            id: user.id,
            email: user.email,
            role: user.roles.role_name
        };

        const accessToken = tokenGenerator(accessPayload);

        const new_jti = uuid4();

        const newRefreshPayload = {
            sub: user.id.toString(),
            jti: new_jti
        };

        const newRefreshToken = refreshTokenGenrate(
            newRefreshPayload
        );

        const hashedRefreshToken = await hasingPassword(
            newRefreshToken
        );

        const expires_at = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
        );

        await rotateRefreshToken({
            user_id: user.id,
            old_jti: storedToken.jti,
            new_jti,
            new_token: hashedRefreshToken,
            expires_at
        });

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: env.NODE_ENV === "production",
            sameSite: env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 15 * 60 * 1000
        });

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: env.NODE_ENV === "production",
            sameSite: env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return AppResponse(
            res,
            200,
            "Session refreshed successfully"
        );

    } catch (error) {
        next(error);
    }
};

export { refreshUser };