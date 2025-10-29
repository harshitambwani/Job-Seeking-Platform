import mongoose from "mongoose";

export const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "MERN_JOB_SEEKING_WEBAPP",
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      bufferCommands: false,
    });
    console.log("Connected to database.");
  } catch (err) {
    console.log(`Some Error occurred. ${err}`);
    process.exit(1);
  }
};