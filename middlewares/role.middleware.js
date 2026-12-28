const adminCheck = (req, res, next) => {
    
    console.log(req.user);
    
    
    if (req.user.role !== "admin") {
        return res.status(401).json({
            success: false,
            message:"You are not allowded"
        })
    }

    next();
    
}

export { adminCheck };