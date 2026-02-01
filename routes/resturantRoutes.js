const express = require("express");

const authMiddleware = require("../middlewares/authMiddleware");
const { createResturantController, getAllResturantController, getResturantByIdController, deleteResturantController } = require("../controllers/resturantController");






const router = express.Router();

// create Resturant|| POST
router.post("/create", authMiddleware, createResturantController)

// Get all resturants
router.get("/getAll", getAllResturantController)

// Get all resturants By ID ||GET
router.get("/get/:id", getResturantByIdController)

// Delete resturant  || Delete
router.delete("/delete/:id", authMiddleware, deleteResturantController)

module.exports = router 