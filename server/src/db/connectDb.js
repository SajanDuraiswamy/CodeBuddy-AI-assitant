import mongoose from "mongoose";

export const connectDb = async (mongoUri) => {
  if (!mongoUri) {
    console.warn("MONGODB_URI is missing. Running without database connection.");
    return;
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
};

