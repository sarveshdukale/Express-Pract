import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from "../models/user.model.js";

export const secret = "mySecret123"

const handleRegistration = async(req, res) => {
    try {
        const { fullName, email, password, age } = req.body;

    if (!(fullName && email && password && age)) {
        return res.status(400).json({
            success: false,
            message:"Provide all details"
        })
        }

        const isExist = await User.find({ email });

        if (!isExist) {
            return res.status(400).json({
              success: false,
              message: "User allready exists with this email",
            });
        }
        
        const hashedPassword = await bcrypt.hash(password, 12);
    
        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword,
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

const handleLogin = async(req,res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message:"Passwor or email wrong"
        })
    }

    const user = await User.findOne({email})

    const isValid = await bcrypt.compare(password, user.password) 
    
    console.log(isValid);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: "Passwor or email wrong",
      });
    }

    const payload = {
      id: user._id,
      role: user.role,
    };

    const token = jwt.sign(payload,secret,{expiresIn:"1h"})
    

    return res.status(200).json({
        success: true,
        message: "Login successfuly",
        token,
        user
    });
    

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

const handleGetUserById = async(req, res) => {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message:"User not found "
        })
    }

    return res.status(200).json({
        success: true,
        message: "User fethced successfully",
        user
    })
}

const handleUpdateUser = async(req,res) => {
    const { fullName, password } = req.body;

    const { id } = req.params;

    if (!fullName && !password) {
        return res.status(400).json({
            success: false,
            message:"Not possible to change this "
        })
    }

    const user = await User.findByIdAndUpdate(id,
        {
            fullName,
            password
        },
        {
            new: true,
            runValidators:true
        }
    )

    return res.status(201).json({
        success: true,
        message: "User updated successfully",
        user
    })
}

const handleDeleteUser = async(req, res) => {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
        return res.status(400).json({
            success: false,
            message: `User not found with thi id ${id}`,
        })
    }

    return res.status(200).json({
      success: true,
      message: `User Deleted successfully of this id ${id}`,
    });
};

const handleProfile = async(req, res) => {
    try {

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(400).json({
                success: false,
                message:"User not found"
            })
        }



        res.status(200).json({
            success: true,
            message: 'User found',
            user
        });
        
        
    } catch (err) {
        console.log(err);
        return res.status(400).json({
            success: false,
            message:"Something went wrong"
        })
        
    }
}

export {handleRegistration,fetchAllUsers,handleGetUserById,handleUpdateUser,handleDeleteUser,handleLogin,handleProfile}