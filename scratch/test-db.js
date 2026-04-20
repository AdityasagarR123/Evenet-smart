
require('dotenv').config({ path: '.env.local' });
const { MongoClient } = require('mongodb');

async function testConnection() {
    const uri = process.env.MONGODB_URI;
    console.log("Testing connection to:", uri.replace(/:([^:@]+)@/, ':****@')); // Hide password in logs

    const client = new MongoClient(uri);

    try {
        await client.connect();
        console.log("✅ SUCCESS: Connected correctly to MongoDB Atlas!");
        
        const db = client.db("EventManagementDB");
        const collections = await db.listCollections().toArray();
        console.log("Found collections:", collections.map(c => c.name));
        
    } catch (err) {
        console.error("❌ FAILED: Could not connect to MongoDB.");
        console.error("Error Message:", err.message);
        
        if (err.message.includes("Authentication failed")) {
            console.log("\nTIP: Your password or username in .env.local is likely wrong.");
        } else if (err.message.includes("IP address") || err.message.includes("whitelist")) {
            console.log("\nTIP: You need to add 'Allow Access from Anywhere (0.0.0.0/0)' in MongoDB Atlas Network Access.");
        }
    } finally {
        await client.close();
    }
}

testConnection();
