import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log(`mongoose connected  ${conn.connection.host} `);
    } catch (error) {
        console.error("Error connecting mongoDb" + error.message);
        process.exit(1); //one means there was a err 0 means success
    }
};
