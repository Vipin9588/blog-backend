import { Request, Response, NextFunction } from "express";
import { newUser } from "#/models/user/new-user.model.js";
import { hasingPassword } from "#/helpers/password.helper.js";
import AppError from "#/helpers/Error_helper/Custom-error-class.helper.js";

const createUserController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const u = req.body;
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError(400, "Email and password are required.")
    }
    const password_hash = await hasingPassword(u.password);
    const user = { ...u, password_hash }
    const createdUser = await newUser(user);
    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: { ...createdUser, password_hash: undefined },
    });
  } catch (error) {
    next(error);
  }
};

export { createUserController }