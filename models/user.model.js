import mongoose from "mongoose";

const userSchema =  mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        minlength: 6,
        required: true,
    },
    age: {
        type: Number,
        required: true
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        defaul : "user"
    }
})

export default mongoose.model('User', userSchema);