

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDb = require("./config/db");

require("dotenv").config();

connectDb();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes


app.use("/api/v1/test", require("./routes/testroutes"));
app.use("/api/v1/auth", require("./routes/authroutes"));
app.use("/api/v1/user", require("./routes/userRoutes"));
app.use("/api/v1/resturant", require("./routes/resturantRoutes"));
app.use("/api/v1/category", require("./routes/categoryRoutes"))
app.use("/api/v1/food", require("./routes/foodRouter"))

// root router
app.get("/", (req, res) => {
    return res.status(200).send("<h1>Welcome to food server</h1>");
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

