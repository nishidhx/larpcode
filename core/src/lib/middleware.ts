import type { Request, Response, NextFunction } from "express"


export const TokenExtractor = (request: Request, response: Response, next: NextFunction) => {
    // const token = request.headers["authorization"];
    // const
    console.log("Entered middleware");
    next(); 
}