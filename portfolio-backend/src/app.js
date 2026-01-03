import express from "express";
import cors from "cors";
import projectRoutes from "./routes/ProjectsRoutes.js";
import SkillRoutes from "./routes/SkillRouter.js";
import ProfileRoutes from "./routes/ProfileRoutes.js";
import adminAuthRoutes from "./routes/adminAuth.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Backend is running successfully"
  });
});

app.use("/api/projects", projectRoutes);
app.use("/api/skill", SkillRoutes);
app.use("/api/profile", ProfileRoutes);
app.use("/api/admin", adminAuthRoutes);

export default app;
