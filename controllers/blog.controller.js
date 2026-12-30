import { log } from "console";
import Blog from "../models/blog.model.js"

const handleCreateBlog = async(req, res) => {
    
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message:"Plese provide title and description of the blog"
            })
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message:"Plese provide image of the blog"
            })
        }

        const blog = await Blog.create({
            title,
            description,
            image:req.file.filename
        })

        return res.status(201).json({
            success: true,
            message: "Blog Created succesfully",
            blog: {
                id: blog._id,
                title:blog.title
            }
        })
        
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message:"Something went wrong"
        })
        
    }
    
    
}

export { handleCreateBlog }

