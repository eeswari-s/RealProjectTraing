import express from "express";
import {
  createJob,
  getPublicJobs,
  getAllJobs,
} from "../Controllers/JobController.js";
import { protect, authorizeRoles } from "../Middleware/AuthMiddleware.js";
import { checkPermission } from "../Middleware/PermissionMiddlewarre.js";

const router = express.Router();

//=======================
// public routes
//=======================
router.get("/public", getPublicJobs);

//=======================
// protected routes
//=======================

// ✅ Create job – HR-1 ONLY
router.post(
  "/",
  protect,
  authorizeRoles("hr"),
  checkPermission("JOB_CREATE"),
  createJob
);

// ✅ View all jobs – HR & Admin (read-only)
router.get(
  "/",
  protect,
  authorizeRoles("admin", "hr"),
  getAllJobs
);

export default router;
