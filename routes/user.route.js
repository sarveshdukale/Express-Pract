import express from 'express';

const router = express.Router();

router.get('/', (req,res) => {
    res.send("All users")
})

router.get("/profile", (req, res) => {
  res.send("users profile");
});

router.post("/register", (req, res) => {
  res.send("user register");
});

router.post("/login", (req, res) => {
  res.send("user login");
});

export default router