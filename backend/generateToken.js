const jwt = require("jsonwebtoken");
require("dotenv").config();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

const userId = "abs1012002";
const token = generateToken(userId);

console.log("Generated JWT Token:", token);
