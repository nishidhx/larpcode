import prisma from "../infrastructure/db/prisma.js"



export const updateUserSession = async (user_id: string, user_activity: string) => {
    await prisma.session.create({
        data: {
            userId: user_id,
            activity: user_activity
        }
    })
}