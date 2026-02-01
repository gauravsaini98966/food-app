const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs")
const JWT = require("jsonwebtoken")

const registerController = async (req, res) => {
    try {
        const { userName, email, password, phone, address, answar } = req.body
        if (!userName || !email || !password || !phone || !address || !answar) {
            res.status(500).send({
                success: false,
                message: "all fields are required"
            })

        }
        const exisiting = await userModel.findOne({ email })
        if (exisiting) {
            return res.status(500).send({
                success: false,
                message: "email already registered"
            })
        }

        //hasing password
        var salt = bcrypt.genSaltSync(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        //create new user
        const user = await userModel.create({
            userName, email,
            password: hashedPassword, phone, address, answar
        })
        res.status(201).send({
            success: true,
            message: "successfully registered",
        })
    }

    catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "error in registration",
            error
        })
    }

}

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body
        //validation
        if (!email || !password) {
            return res.status(500).send({
                success: false,
                message: "please Provide email or password",
            })
        }

        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "user not found"

            })
        }
        //compare  password
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(500).send({
                success: false,
                message: "invalid password"
            })
        }
        // token
        const token = JWT.sign({ "id": user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d"
        })

        res.status(200).send({
            success: true,
            message: "login seccessfully",
            token,
            user
        })


    }
    catch (error) {
        console.log(error);
        res.send(500).send({
            success: false,
            message: "error in login",
            error
        })
    }
};

module.exports = { registerController, loginController }