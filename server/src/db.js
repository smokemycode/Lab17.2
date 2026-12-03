// Connects to MongoDB Atlas using the secret MONGODB_URI from .env
import 'dotenv/config';
import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;

mongoose.connect(uri)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
    .catch((err) => console.error('❌ MongoDB connection error:', err.message));

export default mongoose;