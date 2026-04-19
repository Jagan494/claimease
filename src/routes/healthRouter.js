import express from 'express'
import os from "os"

const healthRouter = express.Router()

healthRouter.get("/health", (req, res, next) => {
    try{

        console.log('Hostname:', os.hostname());
        console.log('Platform:', os.platform(), os.release());
    console.log('Memory:', os.freemem().toPrecision(), '/', os.totalmem());
        console.log('CPU cores:', os.cpus().length);
        res.json({
            "status": "UP",
            "timestamp": new Date().toISOString()
        })
    }
    catch(error){
        next(error);
    }
})

export default healthRouter