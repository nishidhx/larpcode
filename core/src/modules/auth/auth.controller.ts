import type { Request, Response } from "express";
import { createUserHashPass } from "../../lib/hashing.js";
import prisma from "../../infrastructure/db/prisma.js";


export class AuthController {

    public static async registerLarpCodeUser(request: Request, response: Response) {
        /**
         * parms => [username, email, password, firstname, lastname]
         * initially these are the parameters for registering the user.
         */

        const { username, email, password, firstname, lastname } = request.body ?? {};
        
        if (!username || !email || !password || !firstname || !lastname) {
            return response.status(422).json({
                message: "All fields are mandatory. Check the fields again"
            });
        }

        // hash user's pass to store it in the DB
        const passwordHash = await createUserHashPass(password) as string;
        
        const user = await prisma.user.create({
            data: {
                username: username,
                firstName: firstname,
                lastName: lastname,
                email: email,
                password: passwordHash,
            }
        })

        if (!user) {
            return response.json({ message: "Try again, user creation failed"}).status(401);
        }

        return response.status(200).json({
            message: "user created successfully",
            user: {
                username: user.username
            }
        });
    }
 }