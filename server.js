const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const patientRoutes = require("./routes/patientRoutes");
const anesthesistRoutes = require("./routes/anesthesistRoutes");
const insuranceRoutes = require("./routes/insuranceRoutes");
const surgeonRoutes = require("./routes/surgeonRoutes");
const userRoutes = require("./routes/userRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/patients", patientRoutes);
app.use("/api/anesthesists", anesthesistRoutes);
app.use("/api/insurances", insuranceRoutes);
app.use("/api/surgeons", surgeonRoutes);
app.use("/api/users", userRoutes);

// Basic error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res
    .status(err.statusCode || 500)
    .json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });

