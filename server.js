const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();

// Use 'http' and fix the 'localhost' spelling
// 1. Define who is allowed to talk to your server
var corOptions = {
  origin: "https://localhost:8001",
};

// Middlewares
app.use(cors(corOptions));
// Middleware
// This allows your app to parse JSON requests
app.use(express.json());
// Middleware
// This allows parsing of URL encoded data
app.use(express.urlencoded({ extended: true }));

// routers
const router = require("./routes/productRouter.js");
app.use("/api/products", router);

// testing api
app.get("/", (req, res) => {
  res.json({
    message: "Hello from api",
  });
});

// port
const PORT = process.env.PORT || 8080;

//server
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
