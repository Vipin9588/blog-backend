import prisma from "#/config/prisma.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
import { verifyPassword } from "#/helpers/password.helper.js";

const verifyEmail = async (user_id: number, token: string) => {

    if (!Number.isInteger(user_id) || user_id <= 0) {
        throw new AppError(400, "Invalid user ID");
    }

    if (!token || !/^\d{6}$/.test(token)) {
        throw new AppError(400, "Invalid OTP format");
    }

    const isUser = await prisma.users.findUnique({
        where: { id: user_id },
        select: {
            is_verified: true,
            status: true
        }
    });

    if (!isUser) {
        throw new AppError(404, "User not found");
    }

    if (isUser.status === "inactive" || isUser.status === "banned") {
        throw new AppError(403, "Your account is not active");
    }

    if (isUser.is_verified) {
        throw new AppError(400, "Email is already verified");
    }

    const otpRecord = await prisma.email_verification_tokens.findFirst({
        where: { user_id },
        orderBy: { created_at: "desc" }
    });

    if (!otpRecord || !otpRecord.otp_hash) {
        throw new AppError(404, "OTP not found");
    }

    if (Date.now() >= otpRecord.expire_at.getTime()) {
        throw new AppError(400, "OTP has expired");
    }

    const isValidOtp = await verifyPassword(
        token,
        otpRecord.otp_hash
    );
   
    if (!isValidOtp) {
        throw new AppError(400, "Invalid OTP");
    }

    await prisma.$transaction(async (tx) => {

        await tx.users.update({
            where: { id: user_id },
            data: { is_verified: true }
        });

        await tx.email_verification_tokens.deleteMany({
            where: { user_id }
        });

    });

    return true;
};

export { verifyEmail };