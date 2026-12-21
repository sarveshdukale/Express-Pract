import express from 'express'

const app = express();

app.get('/', (req, res) => {
    res.send("Welcome to Learning Express")
})

app.listen(3000, () => {
    console.log("Server is running...");
    
})