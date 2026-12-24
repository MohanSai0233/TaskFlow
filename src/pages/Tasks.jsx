import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import TaskCard from '../components/tasks/TaskCard'
import TaskFilters from '../components/tasks/TaskFilters'
import Loader from '../components/Loader'
import { useTasks } from '../hooks/useTasks'

function Tasks() {
  const { tasks, loading, error, deleteTask, updateTask } = useTasks()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [priority, setPriority] = useState('all')
  const [period, setPeriod] = useState('daily')
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [actionError, setActionError] = useState('')
  const [today] = useState(() => new Date().toISOString().slice(0, 10))

  const filteredTasks = useMemo(() => tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = status === 'all' || task.status === status
    const matchesPriority = priority === 'all' || task.priority === priority
    return matchesSearch && matchesStatus && matchesPriority
  }), [tasks, search, status, priority])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return
    setActionError('')
    try {
      await deleteTask(id)
    } catch (requestError) {
      setActionError(
        requestError.response?.data?.message || 'Unable to delete task.',
      )
    }
  }

  const handleUpdate = async (id, taskData) => {
    setActionError('')
    try {
      await updateTask(id, taskData)
    } catch (requestError) {
      setActionError(
        requestError.response?.data?.message || 'Unable to update task.',
      )
    }
  }

  if (loading && tasks.length === 0) {
    return <Loader message="Loading your tasks..." />
  }

  const completed = tasks.filter((task) => task.status === 'completed').length
  const overdue = tasks.filter((task) => task.status !== 'completed' && task.dueDate && task.dueDate.slice(0, 10) < today).length
  const completionRate = tasks.length ? Math.round((completed / tasks.length) * 100) : 0

  return (
    <div className="tasks-page">
      <div className="tasks-page-header">
        <div>
          <h1>My Tasks</h1>
          <p>Manage daily, weekly, and monthly tasks</p>
        </div>
      </div>

      {(error || actionError) && (
        <p className="auth-error" role="alert">{actionError || error}</p>
      )}

      <div className="task-summary-grid">
        <div className="task-summary-card">
          <div className="summary-icon total">▣</div>
          <div><span>Total Tasks</span><strong>{tasks.length}</strong></div>
          <p>Across all periods</p>
        </div>
        <div className="task-summary-card">
          <div className="summary-icon completed">▣</div>
          <div><span>Completed Tasks</span><strong>{completed}</strong></div>
          <p>{completionRate}% completion rate</p>
        </div>
        <div className="task-summary-card">
          <div className="summary-icon overdue">▣</div>
          <div><span>Overdue Tasks</span><strong>{overdue}</strong></div>
          <p>{overdue ? 'Needs attention' : 'No overdue tasks'}</p>
        </div>
      </div>

      <div className="task-toolbar">
        <div className="task-period-tabs" role="tablist" aria-label="Task period">
          {['daily', 'weekly', 'monthly'].map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={period === item}
              className={period === item ? 'active' : ''}
              onClick={() => setPeriod(item)}
            >
              {item[0].toUpperCase() + item.slice(1)} Tasks
            </button>
          ))}
        </div>
        <div className="task-toolbar-actions">
          <button type="button" className="filter-button" onClick={() => setShowFilters((value) => !value)}>
            <span aria-hidden="true">≡</span> Filter
          </button>
          <Link to="/tasks/new" className="primary-button">+ <span>New Task</span></Link>
        </div>
      </div>

      {showFilters && (
        <TaskFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
          priority={priority}
          setPriority={setPriority}
        />
      )}

      <div className="task-table-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th className="task-check-cell"><input type="checkbox" aria-label="Select all tasks" /></th>
              <th>Task Name</th>
              <th>People</th>
              <th>Priority</th>
              <th>Date and Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task) => (
              <TaskCard key={task._id || task.id} task={task} onDelete={handleDelete} onUpdate={handleUpdate} />
            ))}
          </tbody>
        </table>
        {filteredTasks.length === 0 && (
          <div className="tasks-empty">
            <h3>No tasks found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        )}
      </div>

      <div className="task-pagination">
        <span>Showing {filteredTasks.length ? '1' : '0'} to {filteredTasks.length} of {filteredTasks.length} entries</span>
        <div>
          <button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} aria-label="Previous page">‹</button>
          {[1, 2, 3].map((number) => (
            <button key={number} type="button" className={page === number ? 'active' : ''} onClick={() => setPage(number)}>{number}</button>
          ))}
          <button type="button" onClick={() => setPage((value) => Math.min(3, value + 1))} aria-label="Next page">›</button>
        </div>
      </div>
    </div>
  )
}

export default Tasks
