import { loginUser } from "#/models/user/login-user.model.js";
import { NextFunction, Request, Response } from "express";
import { refreshTokenGenrate, tokenGenerator } from "#/helpers/jwt.helper.js";
import { env } from "#/config/env.js";
import { v4 as uuid4 } from "uuid";
import { addRefreshToken } from "#/models/user/refresh-token.model.js";
import { hasingPassword } from "#/helpers/password.helper.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
import AppResponse from "#/helpers/Response_helper/custom-responseFn.helper.js";
import { isRole, TokenPayload } from "#/type/user/user.type.js";
const loginUserController = async (req: Request, res: Response,next:NextFunction) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            throw new AppError(400,"Email and password are required.")
        }
        const user = await loginUser(email, password); // is Exist
        const jti_id = uuid4(); // for unique refersh token

        if(!isRole(user.roles.role_name)){
             throw new AppError(500, "Invalid user role");
        }

        const payload:TokenPayload = {
            id: user.id,
            email: user.email,
            role: user.roles.role_name,
        }

        const refreshPayload = { //refershToke payload
            sub: user.id.toString(),
            jti: jti_id,
        }

        const token = tokenGenerator(payload); // Access Token       
        const refreshToken = refreshTokenGenrate(refreshPayload);
        const hashedRefreshToken:any= await hasingPassword(refreshToken)
       const refreshTokenTableData = {
            user_id:user.id,
            jti:jti_id,
            token:hashedRefreshToken,
            expires_at: new Date(Date.now()+7*24*60*60*1000)
        }

        await addRefreshToken(refreshTokenTableData);

        res.cookie("accessToken", token, {
            httpOnly: true,
            secure: env.NODE_ENV === "production",
            sameSite: env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 24 * 60 * 60 * 1000,
        })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: env.NODE_ENV === "production",
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        AppResponse(res,200,"Login successful",{ ...user, password_hash: undefined })
    } catch (error) {
        next(error)
    }
}

export { loginUserController }