const mongoose = require("mongoose");
//schema


const categorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "category title is required"]
    },
    imageUrl: {
        type: String,
        default: "https://substackcdn.com/image/fetch/$s_!vrN5!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fbucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com%2Fpublic%2Fimages%2F2eb00aad-8b22-4deb-99e5-2743e8d21967_1640x886.png"

    }

}, { timestamps: true })

module.exports = mongoose.model("Category", categorySchema)