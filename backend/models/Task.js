// MongoDB database schema
const mongoose = require("mongoose");

// ========================================
// TASK SCHEMA
// ========================================

const taskSchema = new mongoose.Schema(
  {
    // Task title
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      minlength: [1, "Task title cannot be empty"],
      maxlength: [100, "Task title cannot exceed 100 characters"]
    },

    // Task description
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"]
    },

    // Current task status
    status: {
      type: String,
      enum: {
        values: ["pending", "in-progress", "completed"],
        message: "Invalid task status"
      },
      default: "pending"
    },

    // Task priority
    priority: {
      type: String,
      enum: {
        values: ["low", "medium", "high"],
        message: "Invalid task priority"
      },
      default: "medium"
    },

    // Task deadline
    dueDate: {
      type: Date,
      default: null
    },

    // Reference to the user who created this task
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Task must belong to a user"]
    }
  },
  {
    // Automatically creates createdAt and updatedAt
    timestamps: true
  }
);

// ========================================
// DATABASE INDEXES
// ========================================

// Helps retrieve a user's tasks by creation date
taskSchema.index({
  user: 1,
  createdAt: -1
});

// Helps filter tasks by status and priority
taskSchema.index({
  user: 1,
  status: 1,
  priority: 1
});

// ========================================
// CREATE TASK MODEL
// ========================================

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;