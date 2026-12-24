function TaskFilters({ search, setSearch, status, setStatus, priority, setPriority }) {
  return (
    <div className="task-filter-panel">
      <input
        type="search"
        placeholder="Search tasks..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        aria-label="Search tasks"
      />
      <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status">
        <option value="all">All statuses</option>
        <option value="pending">Not started</option>
        <option value="in-progress">In progress</option>
        <option value="completed">Done</option>
      </select>
      <select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Filter by priority">
        <option value="all">All priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="urgent">Urgent</option>
      </select>
    </div>
  )
}

export default TaskFilters
