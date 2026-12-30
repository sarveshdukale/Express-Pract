import express from "express";
import UserRouter from "./routes/user.route.js";
import blogsRouter from "./routes/blogs.route.js";
import adminRouter from "./routes/admin.route.js";
import connectDB from "./config/db.js";

const app = express();

app.use(express.json());
app.use('/uploads',express.static('uploads')) 

// let users = [
//     { id: 1, name: "Sarvesh" },
//     { id: 2, name: "Aishwrya" }
// ]

// app.get('/users', (req, res) => {
//     if (!users) {
//         return res.status(400).send({
//             success: false,
//             message:"Users not found"
//         })
//     }

//     return res.status(200).json({
//         success: true,
//         message: "All users are here",
//         users
//     })
// })

// app.get('/user/:id',(req,res) => {
//     const { id } = req.params;

//     if (!id) {
//         return res.status(400).json({
//           success: false,
//           message: "Plese provide id",
//         });
//     }

//     const user = users.find(u => u.id == id)

//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message:"user with this id not found"
//         })
//     }

//     return res.status(200).json({
//         success: true,
//         message: "user found succefully",
//         user
//     });
// })

// app.post('/users/add', (req, res) => {
//     const { name } = req.body;

//     if (!name) {
//         return res.status(400).json({
//             success: false,
//             message:"Enter all details"
//         })
//     }

//     const user = {
//         id: users.length + 1,
//         name
//     }

//     users.push(user);

//     return res.status(201).json({
//         success: true,
//         message: "User created succesfully",
//         user
//     })
// })

// app.patch("users/:id", (req, res) => {
//     const { id } = req.params;

//     const { name } = req.body;

//   if (!id) {
//     return res.status(400).json({
//       success: false,
//       message: "Plese provide id",
//     });
//   }

//   const user = users.find((u) => u.id === id);

//   if (!user) {
//     return res.status(404).json({
//       success: false,
//       message: "user with this id not found",
//     });
//     }

//     user.name = name

//   return res.status(200).json({
//     success: true,
//     message: "user found succefully",
//     user,
//   });
// });

app.use("/api/user", UserRouter);

app.use("/api/admin",adminRouter)

app.use("/api/blogs", blogsRouter);

await connectDB();

app.listen(3000, () => {
  console.log("Server is running...");
});
