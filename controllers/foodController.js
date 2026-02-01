const foodModel = require("../models/foodModel");
const orderModel = require("../models/orderModel");

const createFoodController = async (req, res) => {


    try {
        const { title, description, price, imgeUrl, foodTags, catgeory, code, isAvailable, returnat, rating, } = req.body;

        if (!title || !description || !price || !returnat) {
            return res.status(500).send({
                success: false,
                message: "please provide all field"

            })
        }
        const newFood = new foodModel({ title, description, price, imgeUrl, foodTags, catgeory, code, isAvailable, returnat, rating })
        await newFood.save()
        res.status(201).send({
            success: true,
            message: "new Food item created",
            newFood
        })

    }
    catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "error in create food api"
        })
    }

}

const getAllFoodsController = async (req, res) => {
    try {
        const Food = await foodModel.find({})
        if (!Food) {
            return res.status(404).send({
                success: false,
                message: "no food items found"
            })
        }
        res.status(200).send({
            success: true,
            message: "food is found",
            totalFoods: Food.length,
            Food
        })
    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: "error in get All Foods api"
        })

    }
}

const getSingleFoodController = async (req, res) => {
    const foodId = req.params.id;
    if (!foodId) {
        return res.status(404).send({
            success: false,
            message: "please provide id"
        })

    }
    const food = await foodModel.findById(foodId)
    if (!food) {
        return res.status(404).send({
            success: false,
            message: "no food found with his id"
        })
    }
    res.status(200).send({
        success: true,
        message: "food is found",
        food
    })

}


const getFoodByResturantController = async (req, res) => {
    const ResturantId = req.params.id;
    if (!ResturantId) {
        return res.status(404).send({
            success: false,
            message: "please provide id"
        })

    }
    const food = await foodModel.find({ ResturantId })
    console.log(food)
    if (!food) {
        return res.status(404).send({
            success: false,
            message: "no food found with his id"
        })
    }
    res.status(200).send({
        success: true,
        message: "food based on resturant",
        food
    })

}
const updateFoodController = async (req, res) => {
    try {
        const foodID = req.params.id
        if (!foodID) {
            return res.status(404).send({
                success: false,
                message: "no food id was found"
            })
        }

        const food = await foodModel.findById(foodID)
        if (!food) {
            return res.status(404).send({
                success: false,
                message: "no food found",
                error
            })
        }
        const { title, description, price, imgeUrl, foodTags, catgeory, code, isAvailable, returnat, rating } = req.body;

        const updatedFood = await foodModel.findByIdAndUpdate(foodID, { title, description, price, imgeUrl, foodTags, catgeory, code, isAvailable, returnat, rating }, { new: true })


        res.status(200).send({
            success: true,
            message: "update food data"
        })

    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: "Error in update Food api"
        })

    }

}
const deleteFoodController = async (req, res) => {
    try {
        const foodID = req.params.id

        if (!foodID) {
            res.status(404).send({
                success: false,
                message: "provide food  ID "
            })
        }
        const food = await foodModel.findById(foodID)
        if (!food) {
            res.status(404).send({
                success: false,
                message: "no  food found with ID "
            })

        }
        await foodModel.findByIdAndDelete(foodID)
        res.status(200).send({
            success: true,
            message: "food item deleted"
        })

    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: "error in delete food api"
        })
    }

}

const placeOrderController = async (req, res) => {

    try {
        const { cart } = req.body
        console.log(cart)
        if (!cart) {
            return res.status(500).send(
                {
                    success: false,
                    message: "please  food cart  oor payment method"
                }
            )
        }
        let total = 0;
        cart.map((i) => {
            total += i.price
        })
        console.log(total)

        const newOrder = new orderModel({
            foods: cart,
            payment: total,
            buyer: req.body._id
        })
        console.log("hii")
        await newOrder.save();


        return res.status(201).send({
            success: true,
            message: "order Placed successfully",
            newOrder
        })

    }
    catch (error) {
        return res.status(500).send({
            success: false,
            message: "error in place order api",
            error
        })
    }

}


const orderStatusController = async (req, res) => {
    try {
        const orderId = req.params.id;
        if (!orderId) {
            return res.status(404).send({
                success: false,
                message: "please provide valid order id"
            })
        }

        const { status } = req.body
        const order = await orderModel.findByIdAndUpdate(orderId, { status }, { new: true })
    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: "error in order status api "
        })
    }

}
module.exports = { createFoodController, getAllFoodsController, getSingleFoodController, getFoodByResturantController, updateFoodController, deleteFoodController, placeOrderController, orderStatusController }