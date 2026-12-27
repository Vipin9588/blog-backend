import express from 'express';
import { updateUserController } from '#/controllers/user/update-user.controller.js';
import { deleteUserController } from '#/controllers/user/delete-user.controller.js';
import {getUserController} from "#/controllers/user/get-user.controller.js"
const router =  express.Router();

router.post("/:id",updateUserController);
router.delete("/delete/:id",deleteUserController);
router.get('/me',getUserController)

export default router; 