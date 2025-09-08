import app from "./app.js";
import mongoose from "mongoose";

const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://abhishek:6307126679@cluster0.je3bsj8.mongodb.net/";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB ");
    app.listen(PORT, () => {
      console.log(`Short URL service running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed ", err);
  });
