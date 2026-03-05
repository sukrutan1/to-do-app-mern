import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB CONNECTED SUCCESSFULLY");
  } catch (error) {
    console.error("DB CONNECTİON ERROR!!", error);
    process.exit(0);
  }
};
