// import express from "express"

const express = require("express");
const { testcontroller } = require("../controllers/testcontroller");






const router = express.Router();
router.get("/test-user", testcontroller);



module.exports = router 