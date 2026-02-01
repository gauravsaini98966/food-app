const mongoose = require("mongoose");
//schema


const userschema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, "userName is required "]

    },
    email: {
        type: String,
        required: [true, "email is required"]

    },
    password: {
        type: String,
        required: [true, "password is required"]
    },
    address: {
        type: Array,

    },
    phone: {
        type: String,
        required: [true]
    },
    usertype: {
        type: String,
        required: [true, "usetype is required"],
        default: 'clinet',
        enum: ['clinet', 'admin', 'vendor', 'driver']
    },
    profile: {
        type: String,

    },
    answar: {
        type: String,
        required: [true, "answar is required"]
    }


}, { timestamps: true })

module.exports = mongoose.model("user", userschema)