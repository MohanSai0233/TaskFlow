// Defines API endpoints
const express = require("express");
const router = express.Router();

// Controllers
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} = require("../controllers/taskController");

// Middleware
const authMiddleware = require("../middleware/authMiddleware");
const validateMiddleware = require("../middleware/validateMiddleware");


// ========================================
// TASK CREATION VALIDATION
// ========================================

const validateTask = validateMiddleware([

  (req) => {
    const { title } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return "Task title is required";
    }

    if (title.trim().length > 100) {
      return "Task title cannot exceed 100 characters";
    }
  },

  (req) => {
    const { description } = req.body;

    if (
      description !== undefined &&
      (
        typeof description !== "string" ||
        description.length > 1000
      )
    ) {
      return "Description must be a string with at most 1000 characters";
    }
  },

  (req) => {
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "in-progress",
      "completed"
    ];

    if (status && !allowedStatuses.includes(status)) {
      return "Invalid task status";
    }
  },

  (req) => {
    const { priority } = req.body;

    const allowedPriorities = [
      "low",
      "medium",
      "high"
    ];

    if (priority && !allowedPriorities.includes(priority)) {
      return "Invalid task priority";
    }
  },

  (req) => {
    const { dueDate } = req.body;

    if (
      dueDate !== undefined &&
      dueDate !== null &&
      (
        typeof dueDate !== "string" ||
        Number.isNaN(Date.parse(dueDate))
      )
    ) {
      return "Please provide a valid due date";
    }
  },

  (req) => {
    const { dueTime } = req.body;

    if (
      dueTime !== undefined &&
      dueTime !== null &&
      typeof dueTime !== "string"
    ) {
      return "Due time must be a string";
    }
  },

  (req) => {
    const { assignee } = req.body;

    if (
      assignee !== undefined &&
      assignee !== null &&
      typeof assignee !== "string"
    ) {
      return "Assignee must be a string";
    }
  }

]);


// ========================================
// TASK UPDATE VALIDATION
// ========================================

const validateTaskUpdate = validateMiddleware([

  (req) => {
    const allowedFields = [
      "title",
      "description",
      "status",
      "priority",
      "dueDate",
      "dueTime",
      "assignee"
    ];

    const providedFields = Object.keys(req.body);

    if (
      !providedFields.some((field) => allowedFields.includes(field))
    ) {
      return "Please provide at least one valid field to update";
    }
  },

  (req) => {
    const { title } = req.body;

    if (
      title !== undefined &&
      (
        typeof title !== "string" ||
        !title.trim() ||
        title.trim().length > 100
      )
    ) {
      return "Task title must contain 1 to 100 characters";
    }
  },

  (req) => {
    const { description } = req.body;

    if (
      description !== undefined &&
      (
        typeof description !== "string" ||
        description.length > 1000
      )
    ) {
      return "Description must be a string with at most 1000 characters";
    }
  },

  (req) => {
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "in-progress",
      "completed"
    ];

    if (
      status !== undefined &&
      !allowedStatuses.includes(status)
    ) {
      return "Invalid task status";
    }
  },

  (req) => {
    const { priority } = req.body;

    const allowedPriorities = [
      "low",
      "medium",
      "high"
    ];

    if (
      priority !== undefined &&
      !allowedPriorities.includes(priority)
    ) {
      return "Invalid task priority";
    }
  },

  (req) => {
    const { dueDate } = req.body;

    if (
      dueDate !== undefined &&
      dueDate !== null &&
      (
        typeof dueDate !== "string" ||
        Number.isNaN(Date.parse(dueDate))
      )
    ) {
      return "Please provide a valid due date";
    }
  },

  (req) => {
    const { dueTime } = req.body;

    if (
      dueTime !== undefined &&
      dueTime !== null &&
      typeof dueTime !== "string"
    ) {
      return "Due time must be a string";
    }
  },

  (req) => {
    const { assignee } = req.body;

    if (
      assignee !== undefined &&
      assignee !== null &&
      typeof assignee !== "string"
    ) {
      return "Assignee must be a string";
    }
  }
]);


// ========================================
// PROTECT ALL TASK ROUTES
// ========================================

router.use(authMiddleware);


// ========================================
// TASK ROUTES
// ========================================

// Dashboard statistics
// Keep this BEFORE /:id
router.get("/stats", getTaskStats);

// Create a task
router.post("/", validateTask, createTask);

// Get all tasks
router.get("/", getTasks);

// Get a specific task
router.get("/:id", getTaskById);

// Update a task
router.put("/:id", validateTaskUpdate, updateTask);

// Delete a task
router.delete("/:id", deleteTask);


// ========================================
// EXPORT ROUTER
// ========================================

module.exports = router;