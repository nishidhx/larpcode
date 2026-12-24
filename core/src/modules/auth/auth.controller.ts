import type { Request, Response } from "express";
import { compareUserHashPass, createUserHashPass } from "../../lib/hashing.js";
import prisma from "../../infrastructure/db/prisma.js";
import { LARP_SS_MSG } from "../../phrases/message.js";
import { generateToken } from "../../lib/jwt_tokenGenerator.js";
import { updateUserSession } from "../../lib/status.js";


export class AuthController {


    public static async _delete_by_user_by_id(request: Request, response: Response) {
        /**
         * params => { username, email }
         */

        const { username, email } = request.body ?? {};
        if (!username || !email) return response.status(422).json({ message: LARP_SS_MSG.MANDTORY_FIELD });

        new Promise(async (resolve, reject) => {
            const user = await prisma.user.delete({
                where: {
                    username: username,
                    email: email
                }
            });
            if (user) {
                resolve(user);
            } else {
                reject("user not found");
            }
        }).then((data) => {
            console.log(data);
        })

        return response.status(200).json({ message: "user deleted successfully" });
    }

    public static async registerLarpCodeUser(request: Request, response: Response) {
        /**
         * parms => [username, email, password, firstname, lastname]
         * initially these are the parameters for registering the user.
         */

        const { username, email, password, firstname, lastname } = request.body ?? {};

        if (!username || !email || !password || !firstname || !lastname) {
            return response.status(422).json({
                message: LARP_SS_MSG.MANDTORY_FIELD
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
            return response.json({ message: LARP_SS_MSG.TRY_AGAIN_USER_FAILURE }).status(401);
        }

        return response.status(200).json({
            message: "user created successfully",
            user: {
                username: user.username
            }
        });
    }

    public static async accessLarpCodeUser(request: Request, response: Response) {
        // if querry_param provided then it will follow accordingly others logged in with credentials
        const query_param = request.query.auth ?? "credential_login";
        switch (query_param) {
            case "credential_login": 
                return AuthController.userCredentialLogin(request, response);
            case "Oauth_login":
                return AuthController.userOAuthLogin(request, response);
            default: 
                return response.json({ message: LARP_SS_MSG.INVALID_AUTH_PROVIDER })
        }
    }

    public static async userCredentialLogin(request: Request, response: Response) {
        const { username, email, password } = request.body ?? {};

        if ((!username || !email) || !password) {
            return response.json({ message: LARP_SS_MSG.MANDTORY_FIELD });
        }

        // fetched the user if exists.
        const user = await prisma.user.findFirst({
            where: {
                OR: [{ username: username }, {email: email }],
            }
        })

        if (user) {
            const check_password = await compareUserHashPass(password, user.password) ?? false;
            
            if (check_password && user) {
                const generatedAuthToken = generateToken({ username: user.username, id: user.ID, name: user.firstName.concat(" ", user.lastName), role: user.role})
                await updateUserSession(user.ID, "user_login");
                return response.status(200).json({ message: "user logged in successfully",  token: generatedAuthToken });
            }
        }

        return response.status(400).json({message: "User not found"})
    }

    public static async userOAuthLogin(request: Request, response: Response){

     }

    public static async getUserById(request: Request, response: Response) {
        // const token = 
    }
}