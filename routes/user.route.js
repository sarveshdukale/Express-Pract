import express from 'express';
import { fetchAllUsers, handleRegistration } from '../controllers/user.controller.js';

const router = express.Router();

router.get('/', fetchAllUsers)

router.get("/profile", (req, res) => {
  res.send("users profile");
});

router.post("/register", handleRegistration);

router.post("/login", (req, res) => {
  res.send("user login");
});

export default router