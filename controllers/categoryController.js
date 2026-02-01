const categoryModel = require("../models/categoryModel");
// create category
const createCategoryController = async (req, res) => {

    try {
        const { title, imageUrl } = req.body;

        if (!title, !imageUrl) {
            return res.status(500).send({
                success: false,
                message: "please provide title and imageurl"

            })

        }
        const newCategory = new categoryModel({ title, imageUrl })
        await newCategory.save()
        res.status(201).send({
            success: true,
            message: "category create",
            newCategory
        })


    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: "error in create category ",
            error

        })
    }
}

const getAllCatController = async (req, res) => {
    try {
        const categories = await categoryModel.find({})
        if (!categories) {
            res.status(404).send({
                success: false,
                message: "no categories found"
            })
        }
        res.status(200).send({
            success: true,
            totalcat: categories.length,
            categories

        })
    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: "error in get All categery Api"
        })
    }
}

//update Category
const updateCatController = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, imageUrl } = req.body
        const updatedCategory = await categoryModel.findByIdAndUpdate(id, { title, imageUrl }, { new: true })
        if (!updatedCategory) {
            return res.status(500).send({
                success: false,
                message: "no category found"
            })
        }
        res.status(200).send({
            success: true,
            message: "category updated successfully"
        })

    }
    catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "error in update api"
        })

    }

}

const deleteCatController = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(500).send({
                success: false,
                message: "please provide category ID"
            })

        }
        const category = await categoryModel.findById(id);
        if (!category) {
            return res.status(500).send({
                success: false,
                message: "no category found with this ID"

            })

        }
        await categoryModel.findByIdAndDelete(id);
        res.status(200).send({
            success: true,
            message: "category  deleted sucessfully  "
        })

    }
    catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "error in delete cat api"
        })

    }

}

module.exports = { createCategoryController, getAllCatController, updateCatController, deleteCatController }