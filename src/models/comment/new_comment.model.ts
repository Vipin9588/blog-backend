import prisma from "#/config/prisma.js";
import {CreateCommentDTO,UpdateCommentDTO,CommentResponseDTO} from "#/type/comment/comment.type.js";
import { Role } from "../../type/user/user.type.js";

const newCommentModel = async (data: CreateCommentDTO) => {
 const comment = await prisma.comments.create({
    data: {
        blog_id: data.blog_id,
        parent_id:data.parent_id || null,
        user_id:data.user_id,
        comment: data.comment
    }
 })

 
 return comment;
}

const updateCommentModel = async (user:number,role:Role,commentId: number, data: UpdateCommentDTO) => {
    const whereCondition = role === Role.ADMIN ? { id: commentId }:{ id: commentId,user_id:user }
    const updatedComment = await prisma.comments.update({
        where:whereCondition,
        data: {
            comment: data.comment,
            is_edited: true
        }
    });

    return updatedComment;
}

const deleteCommentModel = async (user:number,role:Role,commentId: number) => {
    const whereCondition = role === Role.ADMIN?{ id: commentId }:{ id: commentId,user_id:user}
    const deletedComment = await prisma.comments.update({
        where:whereCondition,
        data: {
            status: 'deleted'
        }
    });

    return deletedComment;
};

const getCommentByIdModel = async (blogId: number, limit: number, offset: number) => {
 const parentComments = await prisma.comments.findMany({
    where: {
        blog_id: blogId,
        parent_id: null,
        status:"active"
    },
    orderBy: {
        id:"desc"
    },
    take: limit,
    skip: offset

 });

 const count = await prisma.comments.count({
    where:{
        status:"active",
        parent_id:blogId
    }
 })

 return [parentComments,count];
}

const getRepliesByParentIdModel = async (blogId: number, limit: number, offset: number) => {
    const replies = await prisma.comments.findMany({
        where: {
            parent_id: blogId,
            status:"active"
        },
        orderBy: {
            id: "desc"
        },
        take: limit,
        skip: offset
    })

    const count = await prisma.comments.count({
        where:{
            parent_id:blogId,
            status:"active"
        }
    })

    return [count,replies];
}

export {newCommentModel,updateCommentModel,deleteCommentModel,getCommentByIdModel,getRepliesByParentIdModel}