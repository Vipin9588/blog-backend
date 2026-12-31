import { createBlogMediaModel, updateBlogMediaModel, deleteMedia } from "#/models/blog_media/blog_media.model.js"
import { Request, Response, NextFunction } from 'express'
import AppError from "../../helpers/Error_helper/Custom-error-class.helper.js";
import AppResponse from "../../helpers/Response_helper/custom-responseFn.helper.js";

const createBlogMediaController = async (req: Request, res: Response, next: NextFunction) => {
    const  uploaded_by = req.user!.id;
    const data = {...req.body}
   
    if (!uploaded_by || !data.blog_id || !data.file_url) {
        throw new AppError(400, "Bad Request");
    }

    try {
        const newBlogMedia = await createBlogMediaModel(uploaded_by,data);
        AppResponse(res, 201, "uploaded Successfully", newBlogMedia);
    }
    catch (error) {
        next(error)
    }
}


const updateBlogMediaController = async (req: Request, res: Response, next: NextFunction) => {
    const { blog_id, data } = req.body;
    const user = req.user!.id;
    const role = req.user!.role;
    if (!blog_id || !user || !data) {
        throw new AppError(400, "Bad Request");
    }
    try {
        const updatedBlogMedia = await updateBlogMediaModel(user,role,blog_id, data);
        AppResponse(res, 200, "uploade Successfully updated", updatedBlogMedia);

    } catch (error) {
        next(error)
    }
}

const deleteMediaController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const user = req.user!.id;
        const role = req.user!.role;
        const blogId = Number(req.params.blogId);
        const mediaId = Number(req.params.mediaId);

        const result = await deleteMedia(user,role, blogId, mediaId);

        if (!result) {
            throw new AppError(404, "Media not found or unauthorized");
        }
        AppResponse(res, 200, "Media deleted successfully");
    } catch (error) {
        next(error)
    }
};

export { createBlogMediaController, updateBlogMediaController, deleteMediaController }