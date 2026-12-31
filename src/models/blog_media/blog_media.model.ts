
import prisma from "#/config/prisma.js";
import type { createBlogMediaDTO, updateBlogMediaDTO } from "#/type/blog_media/blod_media.type.js";
import { Role } from "../../type/user/user.type.js";

export const createBlogMediaModel = async (
    user: number,
    data: createBlogMediaDTO
) => {
    return await prisma.blog_media.create({
        data: {
            uploaded_by: user,
            blog_id: data.blog_id,
            file_url: data.file_url,
            file_name: data.file_name,
            file_type: data.file_type,
            mime_type: data.mime_type,
            file_size: data.file_size,
            alt_text: data.alt_text,
            caption: data.caption,
            sort_order: data.sort_order
        }
    });
};


export const updateBlogMediaModel = async (
    user: number,
    role: Role,
    blog_media_id: number,
    data: updateBlogMediaDTO
) => {

    const whereCondition = role === Role.ADMIN ? { id: blog_media_id } : { id: blog_media_id, uploaded_by: user }
    return await prisma.blog_media.updateMany({
        where: whereCondition,
        data: {
            ...data
        }
    });
};


export const deleteMedia = async (user: number, role: Role, blogId: number, mediaId: number) => {
    const whereCondition = role === Role.ADMIN ? { id: mediaId, blog_id: blogId } : { id: mediaId, uploaded_by: user, blog_id: blogId }
    return await prisma.blog_media.delete({
        where: whereCondition
    })
}