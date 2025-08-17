import mongoose from "mongoose";

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  try {
    mongoose.set("strictQuery", true);

    await mongoose.connect(mongoURI, {
      maxPoolSize: 50, 
      minPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4,
      autoIndex: false,
    });

    console.log(`✅ MongoDB Connected.`);
  } catch (err) {
    console.error(`❌ MongoDB Connection Error: ${err.message}`);
    setTimeout(connectDB, 5000);
  }
};

export default connectDB;
