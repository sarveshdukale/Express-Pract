import express from "express";
import { handleAdmin } from "../controllers/admin.controller.js";
import { adminCheck } from "../middlewares/role.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get('/',authMiddleware,adminCheck, handleAdmin);

export default router