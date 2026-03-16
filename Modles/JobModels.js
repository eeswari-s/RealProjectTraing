import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    employmentType: {
      type: String,
      enum: ["full-time", "part-time", "contract", "intern"],
      required: true,
    },

    experience: {
      type: String,
      default: "",
    },

    openings: {
      type: Number,
      default: 1,
      min: 1,
    },

    status: {
      type: String,
      enum: ["open", "closed", "paused"],
      default: "open",
    },

    // ✅ NEW FIELD – Job Expiry Date
    expiryDate: {
      type: Date,
      default: null,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Job = mongoose.model("Job", jobSchema);

export default Job;