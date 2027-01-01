import { NextFunction, Request, Response } from 'express'
import { newCommentModel, updateCommentModel, deleteCommentModel, getCommentByIdModel, getRepliesByParentIdModel } from "#/models/comment/new_comment.model.js";
import AppResponse from '#/helpers/Response_helper/custom-responseFn.helper.js';
import AppError from '#/helpers/Error_helper/Custom-error-class.helper.js';
const createCommentController = async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user!.id;
    const comment = {
        blog_id: req.body.blog_id,
        parent_id: req.body.parent_id,
        user_id: user,
        comment: req.body.comment
    }
    if (!comment.blog_id || !comment.comment) {
        throw new AppError(400, "Bad Request");
    }

    try {
        const newComment = await newCommentModel(comment);
        AppResponse(res, 201, "comment successfully added")
    } catch (error) {
        next(error);
    }
}


const updatedCommentController = async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user!.id;
    const role = req.user!.role;
    const { commentId, comment } = req.body;
    if (!commentId || !comment) {
        throw new AppError(400, "Bad Request");
    }
    try {
        const editComment = await updateCommentModel(user, role, commentId, comment);
        res.status(200).json("successfully updated");
    } catch (error) {
        next(error);
    }
}

const deleteComment = async (req: Request, res: Response, next: NextFunction) => {
    const commentId = req.params.id;
    const user = req.user!.id;
    const role = req.user!.role;
    if (!commentId) {
        throw new AppError(400, "Bad Request")
    }
    try {
        const removeComment = await deleteCommentModel(user, role, Number(commentId));
    } catch (error) {
        next(error);
    }
}

const getcomment = async (req: Request, res: Response, next: NextFunction) => {
    const blog = Number(req.params.blogId);
    const limit = Number(req.query.limit);
    const offset = Number(req.query.offset);
    if (!blog) {
        throw new AppError(400, "Bad Request");
    }

    try {
        const comments = await getCommentByIdModel(blog, limit, offset);
        res.status(200).json({
            data: comments,
        })
    } catch (error) {
        next(error);
    }
}

export { createCommentController, updatedCommentController, deleteComment, getcomment }