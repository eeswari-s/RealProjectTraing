import Job from "../Modles/JobModels.js";
import { logAction } from "../Services/AuditLogService.js";

//=======================
// create job
//=======================
export const createJob = async (req, res) => {
  try {
    const {
      title,
      department,
      description,
      location,
      employmentType,
      experience,
      openings,
      expiryDate, // ✅ allow expiryDate input
    } = req.body;

    // basic validation
    if (
      !title ||
      !department ||
      !description ||
      !location ||
      !employmentType
    ) {
      return res.status(400).json({
        message: "Required job fields missing",
      });
    }

    const job = await Job.create({
      title,
      department,
      description,
      location,
      employmentType,
      experience,
      openings,
      expiryDate: expiryDate || null, // ✅ set expiry if provided
      createdBy: req.user._id,
    });

    // 🔍 AUDIT LOG – job created
    await logAction({
      userId: req.user._id,
      action: "job_created",
      entityType: "job",
      entityId: job._id,
    });

    res.status(201).json({
      message: "Job created successfully",
      jobId: job._id,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create job",
      error: error.message,
    });
  }
};

//=======================
// public job list (open jobs)
//=======================
export const getPublicJobs = async (req, res) => {
  try {
    const now = new Date();

    // ✅ AUTO CLOSE expired jobs
    await Job.updateMany(
      {
        status: "open",
        expiryDate: { $ne: null, $lt: now },
      },
      { $set: { status: "closed" } }
    );

    // fetch only active open jobs
    const jobs = await Job.find({
      status: "open",
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch public jobs",
      error: error.message,
    });
  }
};

//=======================
// internal job list (admin / hr)
//=======================
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch jobs",
      error: error.message,
    });
  }
};