import mongoose from 'mongoose'
const profileSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    profileImage: { type: String },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    location: { type: String, required: true },
    socials: [
        {
            icon: String,
            link: String,
        }
    ]
})
const ProfileModel = mongoose.models.profile || mongoose.model("profile", profileSchema)
export default ProfileModel;