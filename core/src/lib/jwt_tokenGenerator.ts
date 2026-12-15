import jwt, { type JwtPayload } from "jsonwebtoken";
import customLogger from "./logger.js";

const TOKEN_JWT_SECRET_KEY = "LARPCODE"

export const generateToken = (paylod: JwtPayload, expireAt?: number) => {
    try {
        const token = jwt.sign(paylod, TOKEN_JWT_SECRET_KEY, {
            expiresIn: expireAt ?? 7 * 24 * 3600 * 60,
            issuer: "larpcode",
            algorithm: "HS256"
        });
        return token;
    } catch (err) {
        customLogger.E(JSON.stringify(err));
        return null;
    }
};


export const verifyUserToken = (token: string) => {
    try {
        const data = jwt.verify(token, TOKEN_JWT_SECRET_KEY, {
            issuer: "larpcode"
        });

        return data;
    } catch (err) {
        customLogger.E(JSON.stringify(err));
        return null;
    }
}