import { Router } from "express";
import { AuthController } from "./auth.controller.js";

const authRouter = Router();

authRouter.post("/signup", AuthController.registerLarpCodeUser);
authRouter.post("/signin", AuthController.accessLarpCodeUser);
authRouter.post("/delete", AuthController._delete_by_user_by_id);

export default authRouter;