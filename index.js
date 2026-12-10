import express from "express";
import cloudinary from "./src/utils/CloudinaryUtils.js";
import cors from 'cors'

const app = express();
app.use(express.json());
app.use(cors())

app.post("/api/upload",async(rq,rs) => {
    try {
        const {image} = rq.body;
        const uploadResponse = await cloudinary.uploader.upload(image,{folder:"recipes"});
        rs.json({
            msg: "Image uploaded!",
            url: uploadResponse.secure_url,
            public_id: uploadResponse.public_id
        }) 
    } catch (error) {
        console.log(error);
        rs.status(500).json({msg: "Upload faild"});
    }
  
})


const PORT = 5000;
app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);

})