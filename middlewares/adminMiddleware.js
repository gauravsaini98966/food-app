const useModel = require('../models/userModel');


module.exports = async (req, res, next) => {
    try {
        const users = await useModel.findById(req.body.id)
        if (users.usertype !== "admin") {
            return res.status(401).send({
                success: false,
                message: 'only admin  access'
            })
        }
        else {
            next();
        }
    }
    catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Un-Authorized Access"
        })
    }
}