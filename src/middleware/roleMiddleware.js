
export const checkRole = ([...allowedRoles]) => {
    try {
        console.log("Role Middleware", allowedRoles)
        return ((req, res, next) => {
            console.log("Request", req.user)
            const currentRole = req.user.role
            console.log("currentRole", currentRole)
            if (!req.user || !req.user.role) {
            return res.status(403).json({ message: "Unauthorized" });
            }
            if (!allowedRoles.includes(req.user.role)) {
                console.log(`Access denied for role: ${req.user.role}`);
                return res.status(403).json({
                    success: false,
                    message: "Forbidden"
            })
            }
            next();
        })
    } catch (error) {
        console.log(`Access denied for role: ${req.user.role}`);
        throw new Error("User not permitted")
    }
}