import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import Loader from '../components/Loader'
import TaskForm from '../components/tasks/TaskForm'
import { useTasks } from '../hooks/useTasks'

function EditTask() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getTaskById, loadTaskById, updateTask, loading } = useTasks()
  const task = getTaskById(id)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (task || loading || error) return undefined

    let cancelled = false
    loadTaskById(id)
      .catch((requestError) => {
        if (!cancelled) {
          setError(
            requestError.response?.data?.message || 'Unable to load task.',
          )
        }
      })

    return () => {
      cancelled = true
    }
  }, [id, task, loading, error, loadTaskById])

  const handleUpdate = async (updatedData) => {
    setSaving(true)
    setError('')
    try {
      await updateTask(id, updatedData)
      navigate('/tasks')
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || 'Unable to update task.',
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading || (!task && !error)) {
    return <Loader message="Loading task..." />
  }

  if (!task) {
    return (
      <div className="tasks-empty">
        <h2>Task not found</h2>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button className="primary-button" onClick={() => navigate('/tasks')}>Back to Tasks</button>
      </div>
    )
  }

  const dueDate = task.dueDate ? String(task.dueDate).slice(0, 10) : ''
  return (
    <div className="task-editor-page">
      <div className="task-editor-heading">
        <h1>Edit Task</h1>
        <p>Update your task information.</p>
      </div>
      <div className="task-editor-card">
        {error && <p className="auth-error" role="alert">{error}</p>}
        <TaskForm
          initialData={{ ...task, dueDate }}
          onSubmit={handleUpdate}
          buttonText={saving ? 'Updating...' : 'Update Task'}
          isSubmitting={saving}
        />
      </div>
    </div>
  )
}

export default EditTask
