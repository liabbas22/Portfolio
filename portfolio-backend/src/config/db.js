import mongoose from 'mongoose'
import createAdminIfNoExists from '../utils/createAdmin.js';
const connectDB = async () => {

    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("✅ MongoDB Connected");
        createAdminIfNoExists();  // it we use to add a Admin email
    } catch (error) {
        console.error("❌ MongoDB Error:", error.message);
        process.exit(1);
    }
}
export default connectDB;