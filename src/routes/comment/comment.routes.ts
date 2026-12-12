import { Router } from "express";
import {createCommentController,updatedCommentController,deleteComment,getcomment} from '#/controllers/comment/comment.controller.js'
const router =  Router();

router.post("/new",createCommentController);
router.delete("/:id",deleteComment);
router.patch("/edit",updatedCommentController);
router.get("/blog/:blogId",getcomment);

export default router;