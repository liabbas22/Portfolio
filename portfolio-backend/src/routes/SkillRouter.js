import express from "express"
import { createSkill, getSkill, deleteSkill } from '../controllers/SkillContriller.js';
const router = express.Router();
router.post('/', createSkill)
router.get('/', getSkill)
router.delete('/:id', deleteSkill)
export default router;
