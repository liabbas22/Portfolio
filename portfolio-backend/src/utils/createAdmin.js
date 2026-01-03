import bcrypt from 'bcrypt';
import AdminModel from '../models/AdminModel.js';

const createAdminIfNoExists = async () => {
    try {
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;
        if (!adminEmail || !adminPassword) return;
        const adminExists = await AdminModel.findOne({ email: adminEmail });
        if (adminExists) return;
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        await AdminModel.create({
            email: adminEmail,
            password: hashedPassword
        })
        console.log("✅ Admin account created");
    } catch (error) {
        console.error("❌ Admin creation failed", error);
    }
}
export default createAdminIfNoExists;