import express from "express";
import {
  createProfile,
  getProfile,
  updateProfile,
  deleteProfile,
} from "../controllers/profileControll.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.post("/", upload.single("profileImage"), createProfile);

router.get("/", getProfile);

router.put("/", upload.single("profileImage"), updateProfile);

router.delete("/", deleteProfile);

export default router;
