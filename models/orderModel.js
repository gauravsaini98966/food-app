const mongoose = require("mongoose");
//schema


const ordersSchema = new mongoose.Schema({

    food: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'food'
    }],
    payment: {},
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'

    },
    status: {
        type: String,
        enum: ['preparing', 'prepare', 'on the way', 'delivery'],
        default: 'preparing'
    }




}, { timestamps: true })


module.exports = mongoose.model("orders", ordersSchema)