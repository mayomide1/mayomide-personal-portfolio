const mongoose = require("mongoose")

const postSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            trim: true,
            required: true
        },
        description:{
            type: String,
            trim: true,
            required: true
        },
        link:{
            type: String,
            trim: true,
            required: true
        },
        imgUrl:{
            type: String,
            trim: true,
            required: true
        }
    },
    {timestamps: true}
)

module.exports = mongoose.model("Post", postSchema)