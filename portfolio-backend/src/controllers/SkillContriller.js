import skillModel from '../models/SkillModel.js';

// CREATE
export const createSkill = async (req, res) => {
    try {
        const { name, icon } = req.body;

        const skill = await skillModel.create({ name, icon });

        res.status(201).json({
            success: true,
            message: 'Skill created successfully!',
            skill
        });
    } catch (error) {
        console.error("Error Skill Post:", error.message);
        res.status(400).json({
            success: false,
            message: 'Skill not created'
        });
    }
};

// GET
export const getSkill = async (req, res) => {
    try {
        const skills = await skillModel.find();

        res.status(200).json({
            success: true,
            message: "Skill fetched successfully!",
            skills
        });
    } catch (error) {
        console.error("Error Skill Get:", error.message);
        res.status(400).json({
            success: false,
            message: "Skill not fetched!"
        });
    }
};

// DELETE
export const deleteSkill = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedSkill = await skillModel.findByIdAndDelete(id);

        if (!deletedSkill) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Skill deleted successfully!"
        });
    } catch (error) {
        console.error("Error in Delete Skill:", error.message);
        res.status(400).json({
            success: false,
            message: "Skill not deleted"
        });
    }
};
