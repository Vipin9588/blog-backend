import { deleteRefreshToken } from "#/models/user/delete-user-token.model.js";
import { Response, Request, NextFunction } from "express";
import { tokenVerification } from "#/helpers/jwt.helper.js";
import { refreshPayload } from "#/type/user/user.type.js";
import { env } from "#/config/env.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
import AppResponse from '#/helpers/Response_helper/custom-responseFn.helper.js';

const cookieOptions = {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "none" as const, 
};

const logout = async (req: Request, res: Response,next:NextFunction) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            throw new AppError(401,"Refresh token required");
        }

        const payload = tokenVerification<refreshPayload>(refreshToken); 

        res.clearCookie("accessToken", cookieOptions);
        res.clearCookie("refreshToken", cookieOptions);

        await deleteRefreshToken(payload.jti);

        AppResponse(res,200,"Logged out successfully") 

    } catch (error) {
       next(error)
    }
};

export { logout };