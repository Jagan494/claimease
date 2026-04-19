import { addPoliciesService, getPoliciesService, updatePoliciesService } from "../services/policyService.js";
import { claimService } from "../services/claimService.js"
const handleResponse = (res, data, status, message = "Success") => {
    res.status(status).json({
        status,
        message,
        data,
    });
};

export const addPolicies = async (req, res, next) => {
    try {
        console.log("Add policy by Agent")

        const result = await addPoliciesService(req, res)

        return result;
        
    } catch (error) {
        console.error("Error in getUser:", error.message);
        next(error);
    }
}

export const getPolicies = async (req, res, next) => {
    try {
        console.log("get policy by customer")

        const result = await getPoliciesService(req, res)
        console.log("result from controller")
        return handleResponse(res, result ,200,"Policy fetched successfully");
        
    } catch (error) {
        console.error("Error in getUser:", error.message);
        next(error);
    }
}

export const updatePolicies= async (req, res, next) => {
    try {
        console.log("update policy by admin")
        const result = await updatePoliciesService(req, res)

        return result;
        
    } catch (error) {
        console.error("Error in getUser:", error.message);
        next(error);
    }
}

export const uploadClaim = async (req, res,next) => {
    try {
        console.log("upload claim controller")
        const claimStatus = await claimService(req, res)
        return handleResponse(res, claimStatus, 200, 'document upload successful.')
    } catch (error) {
        console.log("error in uploadClaim : ", error.message);
        next(error)
    }
}