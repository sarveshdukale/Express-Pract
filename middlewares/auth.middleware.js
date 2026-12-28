import jwt from 'jsonwebtoken';
import { secret } from '../controllers/user.controller.js';

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

         if (!authHeader || !authHeader.startsWith("Bearer ")) {
           return res.status(401).json({
             message: "Access denied. Token required.",
           });
        }
        
        const token = authHeader.split(" ")[1];

      const decoded = jwt.verify(token, secret);
        
        req.user = decoded;

        next();
        
    } catch (err) {
      console.log(err);
      
         return res.status(401).json({
           message: "Invalid or expired token",
         });
    }
}

export default authMiddleware