import express from "express";
import cors from 'cors';
import projectRoutes from '../src/routes/ProjectsRoutes.js';
import SkillRoutes from '../src/routes/SkillRouter.js';
import ProfileRoutes from "../src/routes/ProfileRoutes.js";
import adminAuthRoutes from '../src/routes/adminAuth.js';
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/projects", projectRoutes);
app.use("/api/skill", SkillRoutes)
app.use("/api/profile", ProfileRoutes)
app.use("/api/admin", adminAuthRoutes)

export default app;