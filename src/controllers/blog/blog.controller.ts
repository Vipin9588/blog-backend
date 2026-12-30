import generateOrGetSlug from "#/controllers/slug/slug.controller.js";
import { createNewBlog, deleteBlog, publishBlog, updateBlog } from "#/models/blog/blog.model.js";
import { NextFunction, Request, Response } from 'express';
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";
import AppResponse from "#/helpers/Response_helper/custom-responseFn.helper.js";
const createBlogController = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const { title, content, cover_image, status, visibility, allow_comments } = req.body
        const user_id = req.user!.id;
        const slug_id = await generateOrGetSlug(title);
        const newBlog = await createNewBlog({
            user_id,
            category_id: slug_id,
            title,
            content,
            cover_image,
            status,
            visibility,
            allow_comments
        });
        AppResponse(res, 201, "success", newBlog)
    } catch (error) {
        if (error instanceof Error) {
            next(error);
        }
    }

}


const deleteBlogController = async (req: Request, res: Response, next: NextFunction) => {

    const { id } = req.params;
    const user = req.user!.id;
    const blog_id = Number(id);
    const role = req.user!.role;
    if (isNaN(blog_id)) {
        throw new AppError(400, "Bad Request")
    }
    try {
        const deletedBlog = await deleteBlog(blog_id, user, role);
        AppResponse(res, 200, "Blog deleted successfully");
    } catch (error) {
        next(error);
    }
}


const publishBlogController = async (req: Request, res: Response, next: NextFunction) => {
    const { blog_id, status } = req.body;
    const user = req.user!.id;
    const Bid = Number(blog_id);
    const role = req.user!.role;
    if (isNaN(Bid) || !["draft", "published", "archived"].includes(status)) {
        throw new AppError(400, "Bad Request");
    }

    try {
        const updatedBlog = await publishBlog(user, Bid, status, role);
        AppResponse(res, 200, "successfully updated", updateBlog)
    } catch (error) {
        next(error)
    }
}


const updateBlogController = async (req: Request, res: Response, next: NextFunction) => {
    const blogId = Number(req.params?.id);
    const updatedBlog = req.body;
    const user = req.user!.id;
    const role = req.user!.role;
    if (!blogId || !updatedBlog) {
        throw new AppError(400, "Bad Request");
    }

    try {
        const updated = await updateBlog(user, blogId, updatedBlog, role);
        AppResponse(res, 200, "successfully updated")
    } catch (error) {
        next(error);
    }

}

export { createBlogController, deleteBlogController, publishBlogController, updateBlogController }