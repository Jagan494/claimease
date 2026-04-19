import { json } from "sequelize";
import cacheService from "../cache/cacheService.js";
import { addPoliciesRepo, updatePolicyStatus, getPolicyById, getPolicyByCustId, getAllPolicies } from "../repositories/policyRepository.js";

const handleResponse = (res, data, status, message = "Success") => {
    res.status(status).json({
        status,
        message,
        data,
    });
};

const allowedTransitions = {
  pending: ["active"],
  active: ["lapsed", "matured"],
  lapsed: ["active"],
  matured: []
};

const POL = 'POL';
const RANDOMCHAR = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

const generatePolicyNumber = (length) => {
    var result           = POL;
    var characters       = RANDOMCHAR
    let timestamp = Math.floor(Date.now() / 1000)
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    result = result.concat(timestamp)
    return result;
} 

const allowedStatus = ['pending', 'active', 'matured', 'lapsed'];
export const addPoliciesService = async (req, res, next) => {
    console.log("*** Add policy service layer")
    try {
        const policyData = req.body
        const policyNumber = generatePolicyNumber(3)
        const result = await addPoliciesRepo(policyData, policyNumber)
        return handleResponse(res,result,200,"Policy added successfully")
    } catch (error) {
        res.status(500).send("Error in adding the policy", error)
    }
}

export const getPoliciesService = async (req, res, next) => {
    console.log("*** get policy service layer")
    try {
        const customerId = req.user.id
        console.log("Role", req.user.role)
        console.log("customerId", customerId)
        
        if (req.user.role === "agent" || req.user.role === "admin"){
            const {status, frequency} = req.query
            const cacheKey = `policies:status=${status}:freq=${frequency}`;
            // 1. Try cache first
            const cached = await cacheService.get(cacheKey);
            if (cached) {
                console.log('Cache hit:', cacheKey);
                return JSON.parse(cached);
            }
            const result = await getAllPolicies(status, frequency)
            await cacheService.set(cacheKey, JSON.stringify(result), 900);
            return result
        }
        if (req.user.role === "customer"){
            const cacheKey = `policies:customer:${customerId}`;
            const cached = await cacheService.get(cacheKey)
            if(cached){
                console.log('Cache hit:', cacheKey);
                return json.parse(cached)
            }
            console.log('Cache miss:', cacheKey);
            const result = await getPolicyByCustId(customerId)
            await cacheService.set(cacheKey, JSON.stringify(result), 1800)
            return result
        }
        
    } catch (error) {
        console.log(error.message);
        throw new Error(error)
    }
}
export const updatePoliciesService = async (req, res, next) => {
    console.log("*** update policy service layer ")
    try {

        console.log("req", req.body)
        const { id } = req.params
        const newStatus = req.body.status
        console.log("id,status", id, newStatus)
        if(!allowedStatus.includes(newStatus)){
            throw new Error("Invalid status value");
        }
        const policy = await getPolicyById(id)
        console.log("Policy to be updated", policy)
        if(!policy || !policy.status){
            throw new Error("Policy not found")
        }
        const currentStatus = policy.status
        const isAllowedToChangeStatus = allowedTransitions[currentStatus].includes(newStatus)
        console.log("isAllowedToChange", isAllowedToChangeStatus)
        if(!isAllowedToChangeStatus){
            return res.status(400).send({
                "message": `status can't transitioned from ${currentStatus} to ${newStatus}`
            })
        }
        const result = await updatePolicyStatus(id, newStatus)
        return handleResponse(res,result,200,"Policy added successfully")
    } catch (error) {
        console.log(error.message)
        next(error)
    }
}

