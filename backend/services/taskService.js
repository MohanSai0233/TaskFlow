const serializeTask = (task) => {
  if (!task) return null;

  return {
    id: task.id,
    userId: task.user_id,
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    dueDate: task.due_date,
    dueTime: task.due_time,
    assignee: task.assignee,
    createdAt: task.created_at,
    updatedAt: task.updated_at,
  };
};

const throwSupabaseError = (error) => {
  if (error) throw error;
};

const createTask = async (supabase, userId, taskData) => {
  const { data, error } = await supabase
    .from("tasks")
    .insert({
      user_id: userId,
      title: taskData.title,
      description: taskData.description || "",
      status: taskData.status || "pending",
      priority: taskData.priority || "medium",
      due_date: taskData.dueDate || null,
      due_time: taskData.dueTime || null,
      assignee: taskData.assignee || null,
    })
    .select()
    .single();

  throwSupabaseError(error);
  return serializeTask(data);
};

const getTasks = async (supabase, userId, filters = {}) => {
  let query = supabase
    .from("tasks")
    .select("*", { count: "exact" })
    .eq("user_id", userId);

  if (filters.status) query = query.eq("status", filters.status);
  if (filters.priority) query = query.eq("priority", filters.priority);
  if (filters.search) query = query.ilike("title", `%${filters.search}%`);

  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(filters.limit) || 10));
  const from = (page - 1) * limit;

  const { data, error, count } = await query
    .order("created_at", { ascending: false })
    .range(from, from + limit - 1);

  throwSupabaseError(error);
  return { tasks: data.map(serializeTask), total: count || 0 };
};

const getTaskById = async (supabase, userId, id) => {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", id)
    .eq("user_id", userId)
    .maybeSingle();

  throwSupabaseError(error);
  return serializeTask(data);
};

const updateTask = async (supabase, userId, id, taskData) => {
  const updates = {};
  if (taskData.title !== undefined) updates.title = taskData.title;
  if (taskData.description !== undefined) updates.description = taskData.description;
  if (taskData.status !== undefined) updates.status = taskData.status;
  if (taskData.priority !== undefined) updates.priority = taskData.priority;
  if (taskData.dueDate !== undefined) updates.due_date = taskData.dueDate || null;
  if (taskData.dueTime !== undefined) updates.due_time = taskData.dueTime || null;
  if (taskData.assignee !== undefined) updates.assignee = taskData.assignee || null;

  const { data, error } = await supabase
    .from("tasks")
    .update(updates)
    .eq("id", id)
    .eq("user_id", userId)
    .select()
    .maybeSingle();

  throwSupabaseError(error);
  return serializeTask(data);
};

const deleteTask = async (supabase, userId, id) => {
  const { data, error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id)
    .eq("user_id", userId)
    .select("id");

  throwSupabaseError(error);
  return Boolean(data?.length);
};

const countTasks = async (supabase, userId, applyFilters) => {
  let query = supabase
    .from("tasks")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);
  if (applyFilters) query = applyFilters(query);
  const { count, error } = await query;
  throwSupabaseError(error);
  return count || 0;
};

const getTaskStats = async (supabase, userId) => {
  const [totalTasks, pendingTasks, inProgressTasks, completedTasks] =
    await Promise.all([
      countTasks(supabase, userId),
      countTasks(supabase, userId, (query) => query.eq("status", "pending")),
      countTasks(supabase, userId, (query) => query.eq("status", "in-progress")),
      countTasks(supabase, userId, (query) => query.eq("status", "completed")),
    ]);

  return {
    total: totalTasks,
    pending: pendingTasks,
    inProgress: inProgressTasks,
    completed: completedTasks,
  };
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
};
