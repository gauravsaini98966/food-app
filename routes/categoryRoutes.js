const express = require("express");

const authMiddleware = require("../middlewares/authMiddleware");
const { createCategoryController, getAllCatController, updateCatController, deleteCatController } = require("../controllers/categoryController");







const router = express.Router();

//routes
//create category ||
router.post("/create", authMiddleware, createCategoryController)
router.get("/getAll", getAllCatController)
router.put("/update/:id", authMiddleware, updateCatController)
router.delete("/delete/:id", authMiddleware, deleteCatController)

module.exports = router 