const mongoose = require("mongoose");

async function connectDB() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("Missing MONGO_URI environment variable");
  }

  mongoose.set("strictQuery", true);
  await mongoose.connect(mongoUri);

  // eslint-disable-next-line no-console
  console.log("MongoDB connected");
}

module.exports = connectDB;

