import { Router } from "express";
import { mainController } from "../controllers/main.controller.js";
import { authRouter } from "./auth.router.js";
import { treeRouter } from "./tree.router.js";
import { orderRouter } from "./order.router.js";
import {userRouter} from "./user.router.js";


export const apiRouter = Router();

// Le router principal :
apiRouter.get("/", mainController);

// les autres routes :
// apiRouter.use(treeRouter);
apiRouter.use("/trees", treeRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use('/user', userRouter);
apiRouter.use("/order", orderRouter);