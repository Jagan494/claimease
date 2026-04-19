import express from "express"
import { auth } from "../middleware/authMiddleware.js"

import { getUser } from "../controller/userController.js"


const userRouter = express.Router()



userRouter.get("/user",auth, getUser)




export default userRouter

