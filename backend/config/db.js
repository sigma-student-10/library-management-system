import mongoose from "mongoose";

const dbUrl = process.env.ATLASDB_URL;

export const connectDB = async () => {
    try {
        await mongoose.connect(dbUrl);
        console.log("DB CONNECTED");
    } catch (error) {
        console.log("DB CONNECTION ERROR:", error);
    }
};