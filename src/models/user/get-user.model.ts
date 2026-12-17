import prisma from "#/config/prisma.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
const findUser = async (id: number) => {
    const user = await prisma.user_profiles.findUnique({
        where: {
            user_id: id
         }
    });

    if (!user) {
        throw new AppError(404,"User not found");
    } 

    return user;
};

export {findUser}