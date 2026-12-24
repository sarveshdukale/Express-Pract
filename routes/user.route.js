import express from 'express';
import { fetchAllUsers, handleDeleteUser, handleGetUserById, handleRegistration, handleUpdateUser } from '../controllers/user.controller.js';

const router = express.Router();

router.get('/', fetchAllUsers);
router.get("/:id", handleGetUserById);

router.get("/profile", (req, res) => {
  res.send("users profile");
});

router.post("/register", handleRegistration);
router.post("/:id", handleUpdateUser);

router.delete("/:id", handleDeleteUser);

router.post("/login", (req, res) => {
  res.send("user login");
});

export default router