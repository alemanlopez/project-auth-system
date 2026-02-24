import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config(); 

const MONGO_URI: string = process.env.MONGO_URI || 'mongodb://localhost:27017/auth-api';

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

export default connectDB;
