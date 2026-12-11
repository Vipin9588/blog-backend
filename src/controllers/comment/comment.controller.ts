import { Request, Response } from 'express'
import {newCommentModel,updateCommentModel,deleteCommentModel,getCommentByIdModel,getRepliesByParentIdModel} from "#/models/comment/new_comment.model.js";

const createCommentController = async (req: Request, res: Response) => {2
    const comment = {
        blog_id:req.body.blog_id,
        parent_id:req.body.parent_id,
        user_id:req.user.id,
        comment:req.body.comment
    }
     if(!comment.blog_id || !comment.comment){
       res.status(400).json("required data is Missing !")
     }
   
     try{
      const newComment =await newCommentModel(comment);
       res.status(201).json({status:"successful",Message:"comment successfully added"});
     }catch(error){
      res.status(500).json({status:""});
     }
}


const updatedCommentController= async(req:Request,res:Response)=>{
    const {commentId,comment} = req.body;
     if(!commentId || !comment){
        res.status(400).json("required data is Missing !")
     }
    try {
        const editComment = await updateCommentModel(commentId,comment); 
        res.status(200).json("successfully updated");
    } catch (error) {
        res.status(500).json("server Error")
    }
}

const deleteComment = async(req:Request,res:Response)=>{
    const commentId =  req.params.id;
    if(!commentId){
        res.status(400).json("comment must Require");
    }
    try{
    const removeComment =  await deleteCommentModel(Number(commentId));
    }catch(error){
        res.status(500).json("server Error");
    }
}

const getcomment =  async(req:Request,res:Response)=>{
    const  blog = Number(req.params.blogId);
    const  limit = Number(req.query.limit);
    const offset = Number(req.query.offset);
  if(!blog){
    res.status(400).json("blog id is missing");
  }

    try {
        const comments = await getCommentByIdModel(blog,limit,offset);
        res.status(200).json({
            data:comments,
        })
    } catch (error) {
        res.status(500).json("server Error");
    }
}

export {createCommentController,updatedCommentController,deleteComment,getcomment}