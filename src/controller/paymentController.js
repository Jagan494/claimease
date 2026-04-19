import { paymentService } from "../services/paymentService.js";

const handleResponse = (res, data, status, message = "Success") => {
    res.status(status).json({
        status,
        message,
        data,
    });
};

export const payment = async (req, res, next)=>{
    try {
        console.log("**INSIDE PAYMENT CONTROLLER")
        const result = await paymentService(req, res)
        return handleResponse(res,result,200,'Payment Done')
    } catch (error) {
        next(error);
    }
}