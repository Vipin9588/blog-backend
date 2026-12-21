import prisma from "#/config/prisma.js";
import { Prisma } from "#/generated/prisma/client.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
import { verifyPassword } from "#/helpers/password.helper.js"; 
const deleteRefreshToken = async (user:number,jti_id: string,token:string) => {

    if (!jti_id || typeof jti_id !== "string") {
         throw new AppError(400, "Invalid refresh token ID");
    }

    try {

        const refreshToken = await prisma.refresh_tokens.findFirst({
            where:{
               jti:jti_id,
               user_id:user
            }
        });

      console.log("this is model refresh toke ",refreshToken)

        const deleted = await prisma.refresh_tokens.delete({
            where: {
                jti: jti_id,
                user_id:user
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