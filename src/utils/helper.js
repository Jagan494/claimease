import jwt from "jsonwebtoken"
export const validateUser = (user)=>{
    
    if (!user.name || !user.emailId || !user.password || !user.role) {
        throw new Error("Name, email, password, role are required");
    }
    if (!/\S+@\S+\.\S+/.test(user.emailId)) {
        throw new Error("Invalid email format");
    }
    if (user.password.length < 6) {
        throw new Error("Password must be at least 6 characters long");
    }
    if (!['agent', 'customer', 'admin'].includes(user.role)) {
        throw new Error("Role must be either 'admin' or 'customer' or 'agent'");
    }
    return true;
}

export const validateRole = (req,user)=>{
    console.log("Validating User Role")
    
}

export const generateJWTtoken = (name, emailId) =>{
    const payload = {
        name: name,
        email: emailId
    }

    console.log("payload", payload)
    const token = jwt.sign(payload , 'jagan@123' , {
        expiresIn: '1h' // Token expiration time
    });  
    console.log(typeof(token))
    return token;
}

export default validateUser


