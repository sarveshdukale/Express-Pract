import express from 'express'

const app = express();

app.use(express.json())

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


// Params And Query

app.get('/user/:id', (req, res) => {
    const id = req.params.id;

    res.send(`Users id is ${id}`)
})

app.get("/user", (req, res) => {
  const { id,name } = req.query;

  res.send(`Users id is ${id} & name is ${name}`);
});

app.post('/register', (req, res) => {
    const { fullName, email, age } = req.body;

    console.log(fullName);
    console.log(email);
    console.log(age);


    res.send({
        fullName,
        email,
        age
    })
    
})


app.listen(3000, () => {
    console.log("Server is running...");
    
})