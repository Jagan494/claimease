import express from "express";
import dotenv from "dotenv";
import pool from "./config/db.js";
import myLogger from "./middleware/logger.js";
import authRouter from "./routes/authRouter.js"
import userRouter from "./routes/userRoutes.js"
import policyRouter from "./routes/policyRouter.js";
import paymentRouter from "./routes/paymentRouter.js"
import errorHandling from "./middleware/errorHandler.js";
import {connectRabbitMq} from "./queue/connectionRabbitMQ.js"
import { initiateRedis } from "./cache/redisConnection.js";
import healthRouter from "./routes/healthRouter.js";
import { Worker } from "worker_threads";

const THREAD_COUNT = 4
dotenv.config();
const app = express();

const createWorker = () => {
    return new Promise((resolve, reject)=>{

        const worker = new Worker("./src/workers/multithreading.js",{
            workerData: {
                thread_count: THREAD_COUNT
            }
        })

        worker.on("message", (data) => {
            resolve(data)
        })

        worker.on("error",(err) => {
            reject(`This is blocking route ${err}`)
        })
    })
}

const port = process.env.PORT || 3000;

app.use(express.json())

app.use(myLogger)

await connectRabbitMq()
await initiateRedis()

app.get("/blocking", async (req, res) => {
    let workerPromises = []
    for (let index = 0; index < THREAD_COUNT; index++) {
        workerPromises.push(createWorker())    
    }
    const thread_result = await Promise.all(workerPromises);
    
    const result = 
    thread_result[0] + 
    thread_result[1] + 
    thread_result[2] + 
    thread_result[3]
    res.status(200).send(`Result is ${result}`)
})

app.get("/nonblocking", (req, res) => {
    console.log("in nonblocking code")
    res.status(200).send(`This is non blocking route`)
})



app.use("/", healthRouter)
app.use("/", authRouter)
app.use("/", userRouter)
app.use("/", policyRouter)
app.use("/", paymentRouter)



app.use(errorHandling)




//Server Running
app.listen(port, () => {
    console.log(`Server is listening on port: ${port}`);
});