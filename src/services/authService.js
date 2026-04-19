import bcrypt from "bcrypt";
import {validateUser, generateJWTtoken} from "../utils/helper.js";
import { getUserByEmail, createUserRepo } from "../repositories/userRepo.js";


const handleResponse = (res, data, status, message = "Success") => {
    res.status(status).json({
        status,
        message,
        data,
    });
}

export const signupService = async (req, res) => {
    try {
        // Validate request body
        const {name, emailId, password, role} = req.body
        const validUser = validateUser(req.body);
        if (validUser) {
            const is_unique_email = await getUserByEmail(emailId);
            if (is_unique_email) {
                throw new Error("Email already exists");
            }
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = await createUserRepo(name, emailId, hashedPassword, role);
            return handleResponse(res, newUser, 201, "User created successfully");
        }
    }   catch (error) {
        console.error("Error in signup service:", error.message);
        throw error;
    }
}

export const loginService = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await getUserByEmail(email);
        console.log("user", user)
        if (!user) {
            throw new Error("User not found, please sign up first");
        }
        
        const isPaswordValid = await  bcrypt.compare(password, user.password);
        if (!isPaswordValid) {
            throw new Error("Invalid password");
        }

        const token = await generateJWTtoken(user.name, user.email);
        req.user = user

        return handleResponse(res,token, 200, "Login successful");
    }catch (error) {
        console.error("Error in login service:", error.message);
        throw error;
    }
}