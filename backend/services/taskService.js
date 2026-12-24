// Contains reusable business logic
const mongoose = require("mongoose");
const Task = require("../models/Task");

// ========================================
// HELPER: VALIDATE TASK ID
// ========================================

const validateTaskId = (taskId) => {

  if (!mongoose.isValidObjectId(taskId)) {
    const error = new Error("Invalid task ID");
    error.statusCode = 400;
    throw error;
  }
};


// ========================================
// CREATE TASK
// ========================================

const createTask = async (userId, taskData) => {

  // Create task and associate it with logged-in user
  const task = await Task.create({
    title: taskData.title.trim(),
    description: taskData.description || "",
    priority: taskData.priority || "medium",
    status: taskData.status || "pending",
    dueDate: taskData.dueDate || null,
    user: userId
  });

  return task;
};


// ========================================
// GET ALL TASKS
// ========================================

const getTasks = async (userId, filters = {}) => {

  const {
    status,
    priority,
    search,
    page = 1,
    limit = 10
  } = filters;

  // Build MongoDB query
  const query = {
    user: userId
  };

  // Filter by status
  if (status) {
    query.status = status;
  }

  // Filter by priority
  if (priority) {
    query.priority = priority;
  }

  // Search by title or description
  if (search && search.trim()) {

    const escapedSearch = search.trim().replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const searchRegex = new RegExp(
      escapedSearch,
      "i"
    );

    query.$or = [
      { title: searchRegex },
      { description: searchRegex }
    ];
  }

  // Pagination calculations
  const skip = (page - 1) * limit;

  // Fetch tasks and total count simultaneously
  const [tasks, total] = await Promise.all([

    Task.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Task.countDocuments(query)

  ]);

  return {
    tasks,
    total
  };
};


// ========================================
// GET SINGLE TASK
// ========================================

const getTaskById = async (userId, taskId) => {

  // Validate MongoDB ID
  validateTaskId(taskId);

  // Find task belonging to the authenticated user
  const task = await Task.findOne({
    _id: taskId,
    user: userId
  });

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  return task;
};


// ========================================
// UPDATE TASK
// ========================================

const updateTask = async (userId, taskId, updates) => {

  // Validate MongoDB ID
  validateTaskId(taskId);

  // Find and update only the authenticated user's task
  const task = await Task.findOneAndUpdate(
    {
      _id: taskId,
      user: userId
    },
    {
      $set: updates
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  return task;
};


// ========================================
// DELETE TASK
// ========================================

const deleteTask = async (userId, taskId) => {

  // Validate MongoDB ID
  validateTaskId(taskId);

  // Delete only if task belongs to authenticated user
  const task = await Task.findOneAndDelete({
    _id: taskId,
    user: userId
  });

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  return task;
};


// ========================================
// GET TASK STATISTICS
// ========================================

const getTaskStats = async (userId) => {

  // Current date for overdue calculation
  const currentDate = new Date();

  // Run database queries simultaneously
  const [
    totalTasks,
    pendingTasks,
    inProgressTasks,
    completedTasks,
    overdueTasks,
    highPriorityTasks
  ] = await Promise.all([

    // Total number of tasks
    Task.countDocuments({
      user: userId
    }),

    // Pending tasks
    Task.countDocuments({
      user: userId,
      status: "pending"
    }),

    // In-progress tasks
    Task.countDocuments({
      user: userId,
      status: "in-progress"
    }),

    // Completed tasks
    Task.countDocuments({
      user: userId,
      status: "completed"
    }),

    // Overdue tasks that are not completed
    Task.countDocuments({
      user: userId,
      status: { $ne: "completed" },
      dueDate: { $lt: currentDate }
    }),

    // High-priority tasks that are not completed
    Task.countDocuments({
      user: userId,
      priority: "high",
      status: { $ne: "completed" }
    })

  ]);

  // Calculate completion percentage
  const completionRate = totalTasks === 0
    ? 0
    : Number(
        ((completedTasks / totalTasks) * 100).toFixed(2)
      );

  return {
    totalTasks,
    pendingTasks,
    inProgressTasks,
    completedTasks,
    overdueTasks,
    highPriorityTasks,
    completionRate
  };
};


// ========================================
// EXPORT TASK SERVICES
// ========================================

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
};