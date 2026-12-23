import mongoose from "mongoose";

const connectDB = async() => {
    try {
        await mongoose.connect('mongodb://localhost:27017/express-learning')

        console.log("DB connected successfully");
        
    } catch (err) {
        console.log("error occured :", err.messaage);
        
        process.exit(1);
    }
}

export default connectDB