const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // This pulls the secret string from your .env file
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        process.exit(1); // Stop the engine if we can't connect
    }
};

module.exports = connectDB;