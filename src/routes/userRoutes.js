const express = require("express");
const router = express.Router();
const validateRequest = require("../middleware/validateRequest");
const { registerUserSchema, loginUserSchema } = require("../validations/userValidation");
const {
  registerUser,
  loginUser
} = require("../controllers/userController");

router.post("/register", validateRequest(registerUserSchema), registerUser);
router.post("/login", validateRequest(loginUserSchema), loginUser);

module.exports = router;