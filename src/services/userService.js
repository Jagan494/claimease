import { getUserRepo} from "../repositories/userRepo.js";
import bcrypt from "bcrypt";

const handleResponse = (res, data, status, message = "Success") => {
    res.status(status).json({
        status,
        message,
        data,
    });
};

export const getUserService = async (req, res, next) => {
    try {
        console.log("Service: Fetching all users");
        const result = await getUserRepo();
        return handleResponse(res, result, 200, "Users fetched successfully");
    } catch (error) {
        console.error("Error in getUserService:", error.message);
        next(error);
    }
};


