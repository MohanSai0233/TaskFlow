import { Link } from 'react-router-dom'

function initials(name) {
  return name
    ? name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    : 'NA'
}

function formatDate(date) {
  if (!date) return 'Not set'
  const parsed = new Date(`${date.slice(0, 10)}T12:00:00`)
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function TaskCard({ task, onDelete, onUpdate }) {
  const taskId = task._id || task.id

  return (
    <tr className="task-table-row">
      <td className="task-check-cell"><input type="checkbox" aria-label={`Select ${task.title}`} /></td>
      <td>
        <Link className="task-title-link" to={`/tasks/${taskId}/edit`}>{task.title}</Link>
        <div className="task-row-actions">
          <Link to={`/tasks/${taskId}/edit`}>Edit</Link>
          <button type="button" onClick={() => onDelete(taskId)}>Delete</button>
        </div>
      </td>
      <td>
        <div className="task-assignee">
          <span className="assignee-avatar">{initials(task.assignee)}</span>
          <span>{task.assignee || 'Unassigned'}</span>
        </div>
      </td>
      <td>
        <select
          className={`priority-select priority-${task.priority}`}
          value={task.priority}
          onChange={(event) => onUpdate(taskId, { priority: event.target.value })}
          aria-label={`Priority for ${task.title}`}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </td>
      <td>
        <div className="task-due">
          <span aria-hidden="true">▦</span>
          <span>{formatDate(task.dueDate)}</span>
          {task.dueTime && <><span aria-hidden="true">◷</span><span>{task.dueTime}</span></>}
        </div>
      </td>
      <td>
        <select
          className={`status-select status-${task.status}`}
          value={task.status}
          onChange={(event) => onUpdate(taskId, { status: event.target.value })}
          aria-label={`Status for ${task.title}`}
        >
          <option value="pending">Not started</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Done</option>
        </select>
      </td>
    </tr>
  )
}

export default TaskCard
