const mongoose = require("mongoose");

async function testConnection() {
    try {
        console.log("Testing MongoDB Atlas connection...");
        
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
        });
        
        console.log(" SUCCESS! MongoDB Atlas connected");
        console.log(`Host: ${conn.connection.host}`);
        console.log(`Database: ${conn.connection.name}`);
        console.log(`Ready State: ${conn.connection.readyState}`);
       
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log(` Found ${collections.length} collections:`, collections.map(c => c.name));
        
        await mongoose.disconnect();
        console.log("🔌 Disconnected successfully");
        
    } catch (error) {
        console.error(" Connection failed:");
        console.error("Error:", error.message);
        console.error("Code:", error.code);
        
        if (error.message.includes('ECONNREFUSED') || error.message.includes('ETIMEOUT')) {
            console.log("\n Network Issue - Check:");
            console.log("1. Internet connection");
            console.log("2. MongoDB Atlas IP whitelist");
            console.log("3. Firewall settings");
        }
        
        if (error.message.includes('authentication')) {
            console.log("\n Authentication Issue - Check:");
            console.log("1. Username: abc");
            console.log("2. Password: abc@19 (URL encoded as abc%123)");
            console.log("3. Database user permissions");
        }
    }
}

testConnection();