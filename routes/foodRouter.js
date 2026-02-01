const express = require("express");

const authMiddleware = require("../middlewares/authMiddleware");
const { createFoodController, getAllFoodsController, getSingleFoodController, getFoodByResturantController, updateFoodController, deleteFoodController, placeOrderController, orderStatusController } = require("../controllers/foodController");
const adminMiddleware = require("../middlewares/adminMiddleware");


const router = express.Router();

//routes
// create food
router.post('/create', authMiddleware, createFoodController)
// get All Food
router.get("/getAll", getAllFoodsController)
router.get("/get/:id", getSingleFoodController)
router.get("/getByResturant/:id", getFoodByResturantController)
router.put("/update/:id", updateFoodController)
router.delete("/delete/:id", deleteFoodController)
router.post('/placeorder', placeOrderController)
router.post("/orderStatus/:id", adminMiddleware, orderStatusController)








module.exports = router 