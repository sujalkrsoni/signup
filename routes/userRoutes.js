import express from "express";
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controller/userController.js";


const router = express.Router();

// CRUD routes (protected by JWT)
router.get("/", getUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
