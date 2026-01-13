
const mongoose = require("mongoose");

const uri = "mongodb+srv://Shiv:1234@clustertrial0.zq3mu2v.mongodb.net/testdb?appName=ClusterTrial0";

const connectDB = async () => {
    try {
        
        const conn = await mongoose.connect(
            uri, 
            
    );
     console.log(`Mongodb connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('MongoDB connection error:', error.message);
        console.error(error.stack);
        if (error.reason) {
            console.error('Reason:', error.reason);
        }
        process.exit(1);
    }
}

module.exports = connectDB;