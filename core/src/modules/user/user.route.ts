import { Router } from "express";
import { TokenExtractor } from "../../lib/middleware.js";

const userRouter = Router();

userRouter.use(TokenExtractor)
export default userRouter;