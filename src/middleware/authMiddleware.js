import jwt from 'jsonwebtoken'
import { getUserByEmail } from '../repositories/userRepo.js';
export const auth = async (req, res, next) => {
    try {
        console.log("Auth middleware triggered");
        console.log(req.headers['authorization'])
        const token = req.headers['authorization'].split(" ")[1] // Check both cookie and header
        console.log("token", token)
        if(!token){
            res.status(401).send("Unauthorized: Invalid token");
        }
        const decodeToken = await jwt.verify(token, 'jagan@123')
        console.log('decodeToken', decodeToken)
        const email = decodeToken.email
        console.log("email", email)
        const isValidUser = await getUserByEmail(email)
        console.log("isValidUser",isValidUser)
        req.user = isValidUser
        next()
    } catch (error) {
        console.log("error",error.message)
        res.status(401).send("Unauthorized: Invalid token");
    }
}

