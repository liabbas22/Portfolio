import express from "express";
import { createProject, getProject, getProjectById, updateProject, deleteProject } from "../controllers/ProjectsControll.js";
import parser from '../middlewares/upload.js';

const router = express.Router();
router.post("/", parser.single("image"), createProject);
router.get("/", getProject);
router.put("/:id", parser.single("image"), updateProject)
router.delete("/:id", deleteProject)
router.get("/:id", getProjectById)
export default router;