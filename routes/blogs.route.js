import express from "express";
import { handleCreateBlog } from "../controllers/blog.controller.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("All Blogs");
});

router.post("/create",upload.single('image'),handleCreateBlog);

export default router