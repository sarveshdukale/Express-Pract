import express from 'express'

const app = express();

app.get('/', (req, res) => {
    res.send("Welcome to Learning Express")
})

app.get("/about", (req, res) => {
  res.send("I am learning Express js");
});

app.get("/contact", (req, res) => {
    res.status(200).json({
        name: "sarvesh",
        goal: "to learn Backend",
        
  })
});

// HTTP METHODS

app.get("/users", (req, res) => {
    res.send("Getting all users");
})

app.post("/users", (req, res) => {
  res.send("Creating new user");
});

app.put("/users/:id", (req, res) => {
  res.send("Repacing existing user");
});

app.patch("/users/:id", (req, res) => {
  res.send("updating something of user");
});

app.delete("/users/:id", (req, res) => {
  res.send("deleting a user");
});


app.listen(3000, () => {
    console.log("Server is running...");
    
})