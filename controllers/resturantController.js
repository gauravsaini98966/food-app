const resturantModel = require("../models/resturantModel")

const createResturantController = async (req, res) => {

    try {
        const { title, imageUrl, foods, time, pickup, delivery, isOpen, logoUrl, rating, ratingCount, code, coords } = req.body
        if (!title, !coords) {
            return res.status(500).send({
                success: false,
                message: "please provide title and coords"
            })
        }
        const newresturant = new resturantModel({
            title, imageUrl, foods, time, pickup, delivery, isOpen, logoUrl, rating, ratingCount, code, coords
        })
        await newresturant.save()
        res.status(201).send({
            success: true,
            message: "New Resturant created successfully"
        })

    }

    catch (error) {
        res.status(500).send({
            success: false,
            message: "Error in create Resturant"
        })
    }
}


const getAllResturantController = async (req, res) => {
    try {
        const resturant = await resturantModel.find({})
        if (!resturant) {
            return res.status(404).send({
                success: false,
                message: "no resturant found"
            })
        }
        res.status(200).send({
            success: true,
            totalcount: resturant.length,
            resturant
        })

    }
    catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "error In get all api",
            error
        })
    }

}
const getResturantByIdController = async (req, res) => {
    try {
        const resturantId = req.params.id;
        if (!resturantId) {
            return res.status(404).send({
                success: false,
                message: "Resturant Id is required"
            })
        }
        const resturant = await resturantModel.findById(resturantId)
        if (!resturant) {
            return res.status(400).send({
                success: false,
                message: "Resturant not found",
                error
            })
        }
        res.status(200).send({
            success: true,
            message: "Resturant found successfully",
            resturant
        })
    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: " error in get resturant bu id api"
        })

    }


}
const deleteResturantController = async (req, res) => {
    try {
        const resturantId = req.params.id;
        if (!resturantId) {
            return res.status(404).send({
                success: false,
                message: " no resturant found please provide Resturant Id"
            })
        }
        await resturantModel.findByIdAndDelete(resturantId);
        res.status(200).send({
            success: true,
            messsage: "Resturant delete successfully"

        })
    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: "error in delete resturant api"
        })
    }
}
module.exports = { createResturantController, getAllResturantController, getResturantByIdController, deleteResturantController }