import mongoose from "mongoose";

const mongoURI ="mongodb://localhost:27017/mydatabase"; 

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB:", mongoURI);
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected ✅");
  } catch (error) {
    console.error("MongoDB connection error ❌:", error);
    process.exit(1); 
  }
};

export default connectDB;