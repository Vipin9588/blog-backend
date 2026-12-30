import prisma from "#/config/prisma.js";
import { createBlog } from "#/type/blog/blog.type.js";
import { Role } from "#/type/user/user.type.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";

// Extract only the status type
type BlogStatus = createBlog["status"];
const createNewBlog = async (B: createBlog) => {  // create a new blog post
    const { user_id, category_id, title, content, cover_image, status, visibility, allow_comments } = B
    const blog = prisma.blogs.create({
        data: {
            user_id: user_id,
            category_id: category_id,
            title: title,
            content: content,
            cover_image: cover_image,
            status: status,
            visibility: visibility,
            allow_comments: allow_comments
        }
    })
    return blog;
}


const deleteBlog = async (blog_id: number, user: number, role: Role) => { // delete a blog post by id
    const whereCondition = role === Role.ADMIN ? { id: blog_id } : { id: blog_id, user_id: user };
    const deletedBlog = await prisma.blogs.deleteMany({
        where: whereCondition
    });

    if (deletedBlog.count === 0) {
        throw new AppError(404, "Blog not found");
    }

    return deletedBlog;
};

const publishBlog = async (user: number, blog_id: number, status: BlogStatus, role: Role) => {
    const whereCondition = role === Role.ADMIN ? { id: blog_id } : { id: blog_id, user_id: user }
    const blog = await prisma.blogs.update({
        where: whereCondition,
        data: {
            status: status
        }
    })

    return blog;
}

const updateBlog = async (user: number, blog_id: number, B: createBlog, role: Role) => {
    const whereCondition = role === Role.ADMIN ? { id: blog_id } : { id: blog_id, user_id: user }
    const blog = await prisma.blogs.update({
        where: whereCondition,
        data: B
    })
    return blog;
}


export { createNewBlog, deleteBlog, publishBlog, updateBlog }