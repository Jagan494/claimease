import {signupService, loginService} from '../services/authService.js'

export const signup = async (req, res, next) => {
    try {
        const result = await signupService(req, res);
        return result
        
    } catch (error) {
        next(error);
    }
}

export const login = async (req, res, next) => {
    try {
        const result = await loginService(req, res);
        return result
    } catch (error) {
        next(error);
    }
}