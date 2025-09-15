import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { isAuthed } from "../middlewares/is-authed.middleware.js";

export const authRouter = Router();

authRouter.post("/register", authController.registerUser);
authRouter.post("/login", authController.loginUser);
authRouter.get("/me", isAuthed, authController.getCurrentUserInfo);
authRouter.post("/logout", authController.logoutUser); 