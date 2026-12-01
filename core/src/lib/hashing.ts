import bcrypt from "bcrypt"

const SALT_ROUNDS = 12;

export const createUserHashPass = (password: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        bcrypt.hash(password, SALT_ROUNDS, (err, hash) => {
            if (err) {
                reject(err);
            } else {
                resolve(hash);
            }
        });
    });
};

export const compareUserHashPass = (userPassword: string, HashPass: string): Promise<boolean> => {
    return new Promise((resolve, reject) => {
        bcrypt.compare(userPassword, HashPass, (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    })
}
