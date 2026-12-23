import User from "../models/user.model.js";

const handleRegistration = async(req, res) => {
    try {
        const { fullName, email, password, age } = req.body;

    if (!(fullName && email && password && age)) {
        return res.status(400).json({
            success: false,
            message:"Provide all details"
        })
        }
        
    
        const newUser = await User.create({
            fullName,
            email,
            password,
            age
        })

        res.status(201).json({
            success: true,
            message: "User created successfully",
            newUser
        })

    } catch (err) {
        console.log(err.message);

        res.status(500).json({
            success: false,
            message:"Something going wrong"
        })
        
    }
}

const fetchAllUsers = async(req,res) => {
    const users = await User.find();

    if (!users) {
        return res.status(401).json({
            success: false,
            message:"Users are empty"
        })
    }

    return res.status(200).json({
      success: true,
        message: "Users are fetched successfully",
      users
    });
}

export {handleRegistration,fetchAllUsers}