import mongoose from "mongoose";

export default async function connectDB() {

    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGO_URI not set in environment')

    await mongoose.connect(uri);
    console.log('MongoDB connected');

}