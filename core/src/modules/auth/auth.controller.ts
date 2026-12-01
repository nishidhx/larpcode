import type { Request, Response } from "express";


export class AuthController {

    public static async registerLarpCodeUser(requset: Request, response: Response) {
        /**
         * parms => [username, email, password, firstname, lastname]
         * initially these are the parameters for registering the user.
         */

        const { username, email, password, firstname, lastname } = await requset.body;
        
   
    }
 }