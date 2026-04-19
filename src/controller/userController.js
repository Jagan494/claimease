import { getUserService } from "../services/userService.js";


export const getUser = async (req, res, next) => {
    try {
        console.log("controller");
        const result = await getUserService(req, res); // Pass req and res
        return result;
    } catch (error) {
        console.error("Error in getUser:", error.message);
        next(error); // Pass the error to next()
    }
};


