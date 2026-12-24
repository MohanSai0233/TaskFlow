function TaskStatusBadge({ status }) {
  const labels = {
    pending: 'Not started',
    'in-progress': 'In progress',
    completed: 'Done',
  }

  return (
    <span className={`task-status status-${status}`}>
      {labels[status] || status}
    </span>
  )
}

export default TaskStatusBadge
