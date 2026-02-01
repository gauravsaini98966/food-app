const testcontroller = (req, res) => {
    try {
        res.status(200).send({
            success: true,
            message: "test User Data Api"
        })

    }
    catch (error) {
        console.log("error in the test api", error)
    }

}
module.exports = { testcontroller }