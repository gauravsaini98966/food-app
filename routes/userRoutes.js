const express = require("express");
const { getUserController, updateUserController, updatePasswordController, resetPasswordController, deleteProfileController } = require("../controllers/usercontroller");
const authMiddleware = require("../middlewares/authMiddleware");
// const updateUserController = require("../controllers/updateUserController");





const router = express.Router();
// get user
router.get("/getUser", authMiddleware, getUserController)
//update user  profile
router.put("/updateUser", authMiddleware, updateUserController)
// password update
router.post("/updatePassword", authMiddleware, updatePasswordController)
//password reset
router.post("/resetPassword", authMiddleware, resetPasswordController)
// delete user
router.delete("/deleteUser/:id", authMiddleware, deleteProfileController)



module.exports = router 