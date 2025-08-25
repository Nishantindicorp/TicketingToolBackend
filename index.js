const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const dotenv = require("dotenv");
const jwtConfig = require("./config/jwt.config");
const connectDB = require("./config/db");
const authRoutes = require("./routes/user.routes");

const app = express();

dotenv.config();

connectDB();

app.use(cors());
app.use(bodyParser.json());

app.use("/api", authRoutes);

app.listen(process.env.PORT || 3001, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
