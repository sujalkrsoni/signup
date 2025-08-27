import express from "express";
import { signup } from "../middlewares/authController.js";
const router = express.Router();

router.post("/signup", signup);

export default router;
