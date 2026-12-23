import prisma from "#/config/prisma.js";
import { userType } from "#/type/user/user.type.js";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";

const DEFAULT_ROLE_ID = 1;

const newUser = async (user: userType) => {
    try {
        return await prisma.users.create({
            data: {
                email: user.email,
                password_hash: user.password_hash,
                name: user.name,
                is_verified: false,

                roles: {
                    connect: {
                        id: DEFAULT_ROLE_ID
                    }
                },

                user_profiles: {
                    create: {
                        username: user.username,
                        name: user.name
                    }
                }
            },
            select: {
                id: true,
                email: true,
                name: true,
                is_verified: true,

                user_profiles: {
                    select: {
                        username: true,
                        name: true
                    }
                }
            }
        });

    } catch (error) {

        if (
            error instanceof PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {
            throw new AppError(409, "Email or username already exists.");
        }

        throw error;
    }
};

export { newUser };