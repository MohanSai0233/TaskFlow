import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import TaskForm from '../components/tasks/TaskForm'
import { useTasks } from '../hooks/useTasks'

function CreateTask() {
  const navigate = useNavigate()
  const { createTask } = useTasks()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleCreate = async (taskData) => {
    setSaving(true)
    setError('')
    try {
      await createTask(taskData)
      navigate('/tasks')
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || 'Unable to create task.',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="task-editor-page">
      <div className="task-editor-heading">
        <h1>Create New Task</h1>
        <p>Add a new task to your workspace.</p>
      </div>
      <div className="task-editor-card">
        {error && <p className="auth-error" role="alert">{error}</p>}
        <TaskForm
          onSubmit={handleCreate}
          buttonText={saving ? 'Creating...' : 'Create Task'}
          isSubmitting={saving}
        />
      </div>
    </div>
  )
}

export default CreateTask
