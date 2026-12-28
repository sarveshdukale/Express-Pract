import User from "../models/user.model.js"



const handleAdmin = async (req, res) => {

    const id = req.user.id;
    const admin = await User.findById(id);

    if (!admin) {
        return res.status(404).json({
            success: false,
            message:"Admin not found"
        })
    }

    return res.status(200).json({
        success: true,
        message: "Wellcome to admin dashboard",
        admin
    })
}

export {handleAdmin}