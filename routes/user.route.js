import express from 'express';
import { fetchAllUsers, handleDeleteUser, handleGetUserById, handleLogin, handleProfile, handleRegistration, handleUpdateUser } from '../controllers/user.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', fetchAllUsers);

router.get("/profile", authMiddleware, handleProfile);

router.post("/register", handleRegistration);
router.post("/", handleLogin);

router.get("/:id", handleGetUserById);
router.patch("/:id", handleUpdateUser);
router.delete("/:id", handleDeleteUser);


export default router