import type { Request, Response } from "express";


export class AuthController {

    public static async registerLarpCodeUser(requset: Request, response: Response) {
        response.end("helo");
    }
 }