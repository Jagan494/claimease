import express from "express"
import { auth } from "../middleware/authMiddleware.js"
import { checkRole } from "../middleware/roleMiddleware.js"
import { addPolicies, getPolicies, updatePolicies, uploadClaim } from "../controller/policyController.js"
import { policyValidation  } from "../middleware/validationMiddleware.js"
import { upload } from "../middleware/upload.js"

const policyRouter = express.Router()

const ROLES = {
    AGENT :'agent',
    CUSTOMER: 'customer',
    ADMIN: 'admin'
}

// jagannath.11 -agent jagannath.12-customer jagannath.14-admin
//
//

policyRouter.post("/policies", auth, checkRole([ROLES.AGENT]), policyValidation, addPolicies)
policyRouter.get("/policies", auth, checkRole([ROLES.CUSTOMER, ROLES.AGENT, ROLES.ADMIN]), getPolicies)
policyRouter.put("/policies/:id/status", auth, checkRole([ROLES.ADMIN]), updatePolicies)
policyRouter.post("/policy/:id/upload-claim", auth, checkRole([ROLES.CUSTOMER]) , upload.single('claimPdf'),uploadClaim)



export default policyRouter

