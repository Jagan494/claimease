import express from "express";
import {payment} from "../controller/paymentController.js"
import { checkRole } from "../middleware/roleMiddleware.js";
import { auth } from '../middleware/authMiddleware.js'

const paymentRouter = express.Router()


const ROLES = {
    AGENT :'agent',
    CUSTOMER: 'customer',
    ADMIN: 'admin'
} 
paymentRouter.post("/payment",auth, checkRole([ROLES.CUSTOMER]),payment)


export default paymentRouter