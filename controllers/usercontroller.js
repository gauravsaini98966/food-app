const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");

// GET USER INFGO
const getUserController = async (req, res) => {
    try {
        // find user

        const user = await userModel.findById({ _id: req.user.id });
        console.log(user);
        //validation
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User Not Found",
            });
        }
        //hiden password
        user.password = undefined;

        //resp
        res.status(200).send({
            success: true,
            message: "User get Successfully",
            user,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Eror in Get User API",
            error,
        });
    }
};

//update user
const updateUserController = async (req, res) => {
    try {
        const user = await userModel.findById({ _id: req.user.id });
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "user not found"
            })
        }
        const { userName, address, phone } = req.body
        if (userName) user.userName = userName;
        if (address) user.address = address;
        if (phone) user.phone = phone;
        await user.save()

        res.status(200).send({
            success: true,
            message: "user updated successfully",
        })
    }
    catch (error) {
        console.log(error);
        res.status(500).send
            ({
                success: false,
                message: "error in update user api"
            })



    }
}

const updatePasswordController = async (req, res) => {
    try {
        const user = await userModel.findById({ _id: req.user.id })
        // validation
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            })
        }
        //get data from user
        const { oldPassword, newPassword } = req.body
        if (!oldPassword || !newPassword) {
            return res.status(400).send({
                success: false,
                message: "please provide old or new password"
            })
        }
        const isMatch = await bcrypt.compare(oldPassword, user.password)
        if (!isMatch) {
            return res.status(500).send({
                success: false,
                message: "invalid password"
            })
        }

        //hash password
        var salt = bcrypt.genSaltSync(10)
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        user.password = hashedPassword;
        await user.save()
        // console.log(newPassword)
        res.status(200).send({
            success: true,
            message: "password updated!"
        })
    }
    catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "error in update password api",
            error
        })
    }


}


const resetPasswordController = async (req, res) => {
    try {
        const { email, answer, newPassword } = req.body;
        if (!email || !answer || !newPassword) {
            return res.status(500).send({
                success: false,
                message: "Please Provide All Fields",
            });
        }
        console.log(email, answer)
        const user = await userModel.findOne({ email });
        console.log(user);
        if (!user) {
            return res.status(500).send({
                success: false,
                message: "User Not Found or invlaid answer",
            });
        }
        //hashing password
        var salt = bcrypt.genSaltSync(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        user.password = hashedPassword;
        await user.save();
        res.status(200).send({
            success: true,
            message: "Password Reset SUccessfully",
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "eror in PASSWORD RESET API",
            error,
        });
    }
};
// delete profile account

const deleteProfileController = async (req, res) => {
    try {
        await userModel.findByIdAndDelete(req.params.id)
        res.status(200).send({
            success: true,
            message: "user deleted successfully"
        })
    }
    catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "error in delete profile api"
        })

    }
}



module.exports = { getUserController, updateUserController, updatePasswordController, resetPasswordController, deleteProfileController }