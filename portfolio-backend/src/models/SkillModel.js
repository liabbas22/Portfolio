import mongoose, { model } from 'mongoose'
const skillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    icon: { type: String, required: true }
})
const skillModel = mongoose.models.skill || mongoose.model("skill", skillSchema)
export default skillModel;