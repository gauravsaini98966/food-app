const mongoose = require("mongoose");
//schema


const foodSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "food title is require"]
    },
    description: {
        type: String,
        required: [true, 'food description is require']
    },
    price: {
        type: String,
        required: [true, 'food price is require']
    },
    imgeUrl: {
        type: String,
        default: "https://substackcdn.com/image/fetch/$s_!vrN5!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fbucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com%2Fpublic%2Fimages%2F2eb00aad-8b22-4deb-99e5-2743e8d21967_1640x886.png"


    },

    foodTags: {
        type: String,

    },
    catgeory: {
        type: String
    },
    code: {
        type: String

    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    returnat: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "resturant"
    },
    rating: {
        type: Number,
        default: 5,
        min: 1,
        max: 5
    },
    ratingCount: {
        type: String
    },



}, { timestamps: true })


module.exports = mongoose.model("Foods", foodSchema)