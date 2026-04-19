import { getUserById } from "../repositories/userRepo.js";


export const policyValidation = async (req, res, next) => {
    try {
        console.log("**** INSIDE POLICY VALIDATION", req.body);
        const {
            customerId,
            premiumAmount,
            frequency,
            startDate,
            maturityDate
        } = req.body
        if(!customerId || !premiumAmount || !frequency || !startDate || !maturityDate){
            return res.status(403).send("Please provide all the required fields");
        }
        const isCustomerPresent = await getUserById(customerId)
        if (isCustomerPresent<1) {
            return res.status(403).send("Customer doesn't exist");
        }

        if (premiumAmount < 1) {
            return res.status(403).send("Premium amount should be a positive value");
        }

        if (!(frequency == "monthly" || frequency == "yearly")) {
            return res.status(403).send("frequency should be either monthly or yearly");
        }

        compareDates(startDate, maturityDate);
        next()
    } catch (error) {
        next(error)
    }
}

const  compareDates = (startDateStr, maturityDateStr) => {
    try {
        // Parse the input strings into Date objects
        const startDate = new Date(startDateStr);
        const maturityDate = new Date(maturityDateStr);
        if(isNaN(startDate) || isNaN(maturityDate)){
            throw new Error("Invalid date format. Use YYYY-MM-DD or a valid date string.");
        }
        // Compare the dates
        let isDate = false
        if (startDate.getTime() > maturityDate.getTime()) {
            console.log("Start date is after maturity date.");
            throw new Error("Start date is after maturity date.")
        } else if (startDate.getTime() < maturityDate.getTime()) {
            console.log("Start date is before maturity date.");
            isDate = true
        } else {
            console.log("Start date and maturity date are the same.");
            throw new Error("Start date and maturity date are the same.")
        }
        return isDate;
        
    } catch (error) {
        next(error)
    }
}