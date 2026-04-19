const myLogger = (err, req, res, next)=>{
    const START = new Date().toISOString()
    console.log(`[INFO] ${START}  -  ${req.originalUrl}`)
    console.log("**************");
    next()
}

export default myLogger;