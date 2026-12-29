import { error } from "console";
import multer from "multer";

import path from 'path';


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null,'/uploads')
    },

    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1E9) + path.extname(file.originalname);

        cb(null, uniqueName);
    }
})

const filefilter = (req, file, cb) => {
    
    const allowdedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (allowdedTypes.includes(file.mimetype)) {
        cb(null,true)
    } else {
        cb(new Error("Only JPG, PNG and WEBP images are allowed"));
    }
}

const upload = multer({
  storage: storage,
  fileFilter: filefilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

export default upload;