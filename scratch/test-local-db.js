
const dbConnect = require('./src/lib/mongodb').default;
const Event = require('./src/models/Event').default;
require('dotenv').config({ path: '.env.local' });

async function testLocal() {
    console.log("Testing local connection to:", process.env.MONGODB_URI);
    try {
        await dbConnect();
        console.log("✅ SUCCESS: Connected to LOCAL MongoDB via Mongoose!");
        
        const count = await Event.countDocuments();
        console.log("Current event count:", count);
        
    } catch (err) {
        console.error("❌ FAILED: Could not connect to local MongoDB.");
        console.error(err.message);
    } finally {
        process.exit(0);
    }
}

testLocal();
