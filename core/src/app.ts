import express from "express";
import { authRouter, userRouter } from "./modules/index.js";
import cors from "cors"
const app = express();

const API_PREFIX = "/api/v1";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(`${API_PREFIX}/auth`, authRouter);
app.use(`${API_PREFIX}/user`, userRouter);

export default app;