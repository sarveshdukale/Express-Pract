import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("All Blogs");
});

router.post("/create", (req, res) => {
  res.send("Blog Created");
});

export default router