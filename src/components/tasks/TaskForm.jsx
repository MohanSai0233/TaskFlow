import { useState } from 'react'

const emptyTask = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  dueDate: '',
  dueTime: '',
  assignee: '',
}

function TaskForm({
  initialData = emptyTask,
  onSubmit,
  buttonText = 'Save Task',
  isSubmitting = false,
}) {
  const [formData, setFormData] = useState(() => ({ ...emptyTask, ...initialData }))
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    if (!formData.title.trim()) {
      setError('Task title is required.')
      return
    }
    onSubmit({ ...formData, title: formData.title.trim() })
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {error && <p className="auth-error">{error}</p>}
      <label htmlFor="task-title">Task Title</label>
      <input id="task-title" name="title" value={formData.title} onChange={handleChange} placeholder="Enter task title" maxLength={120} required />

      <label htmlFor="task-description">Description</label>
      <textarea id="task-description" name="description" value={formData.description} onChange={handleChange} placeholder="Describe your task" rows={5} />

      <div className="task-form-grid">
        <div>
          <label htmlFor="task-status">Status</label>
          <select id="task-status" name="status" value={formData.status} onChange={handleChange}>
            <option value="pending">Not started</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Done</option>
          </select>
        </div>
        <div>
          <label htmlFor="task-priority">Priority</label>
          <select id="task-priority" name="priority" value={formData.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
      </div>

      <div className="task-form-grid">
        <div>
          <label htmlFor="task-date">Due Date</label>
          <input id="task-date" type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="task-time">Due Time</label>
          <input id="task-time" type="text" name="dueTime" value={formData.dueTime} onChange={handleChange} placeholder="3:00 PM" />
        </div>
      </div>

      <label htmlFor="task-assignee">Assignee</label>
      <input id="task-assignee" name="assignee" value={formData.assignee} onChange={handleChange} placeholder="Team member name" />

      <button type="submit" className="primary-button task-form-submit" disabled={isSubmitting}>
        {buttonText}
      </button>
    </form>
  )
}

export default TaskForm
