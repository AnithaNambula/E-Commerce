const mongoose = require("mongoose")

const connectDb = async () => {
    try {
        console.log("Connecting to MongoDB Atlas...");
        
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000, 
            socketTimeoutMS: 45000, 
        });
        
        console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
        console.log(`Database: ${conn.connection.name}`);
        
    } catch (err) {
        console.error("MongoDB Atlas Connection Failed:");
        console.error("Error:", err.message);
        
       
        if (err.message.includes('ECONNREFUSED') || err.message.includes('ETIMEOUT')) {
            console.log("\n Troubleshooting Steps:");
            console.log("1. Check your internet connection");
            console.log("2. Verify MongoDB Atlas cluster is running");
            console.log("3. Check Network Access (IP Whitelist) in MongoDB Atlas:");
            console.log("   - Go to https://cloud.mongodb.com");
            console.log("   - Navigate to Network Access");
            console.log("   - Add your IP address or use 0.0.0.0/0 for all IPs");
            console.log("4. Verify your connection string and credentials");
        }
        
        if (err.message.includes('authentication failed')) {
            console.log("\n Authentication Issue:");
            console.log("1. Check your username and password");
            console.log("2. Make sure the user has proper database permissions");
        }
        
        process.exit(1);
    }
}

module.exports = connectDb