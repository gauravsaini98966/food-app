// const express = require("express")


// const { registerController, loginController } = require("../controllers/authcontrollers")


// const router = express.Router();
// //router 
// //Register|| POST
// router.post('/register', registerController)
// //login
// router.post('/login', loginController)


// module.exports = router

const express = require("express");
const {
    registerController,
    loginController,
} = require("../controllers/authControllers");

const router = express.Router();

//routes
//REGISTER || POST
router.post("/register", registerController);

// LOGIN || POST
router.post("/login", loginController);

module.exports = router;