import express from 'express'
import bcrypt from 'bcrypt'
import AdminModel from '../models/AdminModel.js';
import jwt from "jsonwebtoken";
const router = express.Router();
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const admin = await AdminModel.findOne({ email });
        if (!admin) return res.status(401).json({ success: false, message: "Invalid email. Please enter correct email!" });
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) return res.status(401).json({ success: false, message: "Invalid password. Plese enter correct password!" })

        const token = jwt.sign(
            { id: admin._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )
        res.json({ success: true, token })
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
        console.log("Error Login", error);
    }
})
export default router;