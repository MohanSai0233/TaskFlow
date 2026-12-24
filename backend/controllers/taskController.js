// Handles API requests and responses
const taskService = require("../services/taskService");

// ========================================
// CREATE TASK
// POST /api/tasks
// ========================================
const createTask = async (req, res, next) => {
  try {
    const {
      title,
      description,
      priority,
      status,
      dueDate,
      dueTime,
      assignee
    } = req.body;

    // Validate required field
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required"
      });
    }

    // Get authenticated user's ID
    const userId = req.user.id || req.user._id;

    // Call service layer
    const task = await taskService.createTask(req.supabase, userId, {
      title,
      description,
      priority,
      status,
      dueDate,
      dueTime,
      assignee
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      task
    });

  } catch (error) {
    next(error);
  }
};


// ========================================
// GET ALL TASKS
// GET /api/tasks
// ========================================
const getTasks = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;

    // Extract filters from query parameters
    const {
      status,
      priority,
      search
    } = req.query;

    // Pagination
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    // Validate status
    const allowedStatuses = [
      "pending",
      "in-progress",
      "completed"
    ];

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status"
      });
    }

    // Validate priority
    const allowedPriorities = [
      "low",
      "medium",
      "high"
    ];

    if (priority && !allowedPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task priority"
      });
    }

    // Call service layer
    const result = await taskService.getTasks(req.supabase, userId, {
      status,
      priority,
      search,
      page,
      limit
    });

    return res.status(200).json({
      success: true,
      message: "Tasks fetched successfully",
      tasks: result.tasks,
      pagination: {
        total: result.total,
        page,
        limit,
        totalPages: Math.ceil(result.total / limit)
      }
    });

  } catch (error) {
    next(error);
  }
};


// ========================================
// GET SINGLE TASK
// GET /api/tasks/:id
// ========================================
const getTaskById = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const { id } = req.params;

    // Call service layer
    const task = await taskService.getTaskById(req.supabase, userId, id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task fetched successfully",
      task
    });

  } catch (error) {
    next(error);
  }
};


// ========================================
// UPDATE TASK
// PUT /api/tasks/:id
// ========================================
const updateTask = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const { id } = req.params;

    // Only allow these fields to be updated
    const allowedFields = [
      "title",
      "description",
      "status",
      "priority",
      "dueDate",
      "dueTime",
      "assignee"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    // Check whether there is anything to update
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one valid field to update"
      });
    }

    if (
      updates.title !== undefined &&
      (typeof updates.title !== "string" || !updates.title.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Task title cannot be empty"
      });
    }

    if (
      updates.status !== undefined &&
      !["pending", "in-progress", "completed"].includes(updates.status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status"
      });
    }

    if (
      updates.priority !== undefined &&
      !["low", "medium", "high"].includes(updates.priority)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task priority"
      });
    }

    if (updates.title !== undefined) {
      updates.title = updates.title.trim();
    }

    // Call service layer
    const task = await taskService.updateTask(
      req.supabase,
      userId,
      id,
      updates
    );
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task
    });

  } catch (error) {
    next(error);
  }
};


// ========================================
// DELETE TASK
// DELETE /api/tasks/:id
// ========================================
const deleteTask = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const { id } = req.params;

    // Call service layer
    const deleted = await taskService.deleteTask(req.supabase, userId, id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });

  } catch (error) {
    next(error);
  }
};


// ========================================
// GET TASK STATISTICS
// GET /api/tasks/stats
// ========================================
const getTaskStats = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;

    // Call service layer
    const stats = await taskService.getTaskStats(req.supabase, userId);

    return res.status(200).json({
      success: true,
      message: "Task statistics fetched successfully",
      stats
    });

  } catch (error) {
    next(error);
  }
};


// ========================================
// EXPORT CONTROLLERS
// ========================================
module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
};