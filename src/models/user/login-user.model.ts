import prisma from "#/config/prisma.js";
import { verifyPassword } from "#/helpers/password.helper.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";

const loginUser = async (userEmail: string, password: string) => {

    try {
        const isUser = await prisma.users.findUnique({
            where: { email: userEmail },
            select: { is_verified: true, status: true }
        })

        if (!isUser) {
            throw new AppError(404, "User not found")
        }
        if (isUser?.status === "inactive") {
            throw new AppError(403, "Your account is inactive");
        }
        if (isUser?.status === "banned") {
            throw new AppError(404, "Your account is banned");
        }
        if(!isUser?.is_verified){
            throw new AppError(403, "Please verify your email first");
        }

        const user = await prisma.users.findUnique({
            where: {
                email: userEmail,
            },
            include: {
                user_profiles: true,
                roles: true
            }
        });

        if (!user) {
            throw new AppError(401, "Invalid email and password");
        }
        const isPasswordValid = await verifyPassword(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            throw new AppError(401, "Invalid email and password");
        }

        return user
    } catch (error) {
        throw error;
    }
};



export { loginUser }