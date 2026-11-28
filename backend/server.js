require('dotenv').config()
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const Post = require('./post')

const app = express()

app.use(express.json())
app.use(cors())

app.get("/posts", async(req, res) => {
    try{
    const posts = await Post.find()
    res.status(200).json(posts)
    }catch(error){
        res.status(500).json({message: error.message})
    }
})

app.post("/post", async(req, res) => {
    try{
        const {title, description, link, imgUrl} = req.body
    const post = await Post.create({
        title,
        description,
        link,
        imgUrl
    })
    res.status(200).json({message: "Post created successfully", post})

    }catch(error){
        res.status(500).json({message: error.message})
    }
})

app.put("/post/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, link, imgUrl } = req.body;

        const post = await Post.findById(id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        
        post.title = title;
        post.description = description;
        post.link = link;
        post.imgUrl = imgUrl;

        await post.save();

        res.status(200).json({ message: "Post updated successfully", post });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.delete("/post/:id", async(req, res) => {
    try{
    const {id} = req.params
    const post = await Post.findByIdAndDelete(id)
    res.status(200).json({message: "Post has been deleted"})

    }catch(error){
        res.status(500).json({message: error.message})
    }
})


mongoose.connect(process.env.MONGO_URI).then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`listening on port ${process.env.PORT}`)
    })
})