const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    getUsers
} = require("../controllers/adminController");

router.get(
    "/users",
    authMiddleware,
    getUsers
);

module.exports = router;