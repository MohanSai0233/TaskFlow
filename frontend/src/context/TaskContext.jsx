import { useCallback, useEffect, useRef, useState } from 'react'

import { useAuth } from '../hooks/useAuth'
import {
  createTask as createTaskAPI,
  deleteTask as deleteTaskAPI,
  getTaskById as fetchTaskById,
  getTasks as fetchTasks,
  updateTask as updateTaskAPI,
} from '../services/taskService'
import { TaskContext } from './taskContextValue'

export function TaskProvider({ children }) {
  const { isAuthenticated, user } = useAuth()
  const ownerId = user?._id || user?.id || user?.email
  const [taskState, setTaskState] = useState({ ownerId: null, tasks: [] })
  const [taskError, setTaskError] = useState({ ownerId: null, message: '' })
  const requestId = useRef(0)
  const tasks =
    isAuthenticated && taskState.ownerId === ownerId ? taskState.tasks : []
  const loading =
    isAuthenticated &&
    taskState.ownerId !== ownerId &&
    taskError.ownerId !== ownerId
  const error =
    isAuthenticated && taskError.ownerId === ownerId ? taskError.message : ''

  const refreshTasks = useCallback(async () => {
    const currentRequestId = ++requestId.current

    if (!isAuthenticated) {
      return
    }

    try {
      const response = await fetchTasks()
      if (!Array.isArray(response.tasks)) {
        throw new Error('Backend response must contain a tasks array.')
      }
      if (currentRequestId === requestId.current) {
        setTaskState({ ownerId, tasks: response.tasks })
        setTaskError({ ownerId, message: '' })
      }
    } catch (requestError) {
      if (currentRequestId === requestId.current) {
        setTaskError({
          ownerId,
          message:
            requestError.response?.data?.message ||
            requestError.message ||
            'Unable to load tasks.',
        })
      }
    }
  }, [isAuthenticated, ownerId])

  useEffect(() => {
    if (isAuthenticated) {
      void Promise.resolve().then(refreshTasks)
    } else {
      requestId.current += 1
      setTaskState({ ownerId: null, tasks: [] })
      setTaskError({ ownerId: null, message: '' })
    }
  }, [isAuthenticated, refreshTasks])

  const createTask = async (taskData) => {
    const response = await createTaskAPI(taskData)
    if (!response.task) {
      throw new Error('Backend response must contain a task.')
    }
    setTaskState((previous) => ({
      ownerId,
      tasks: [
        ...(previous.ownerId === ownerId ? previous.tasks : []),
        response.task,
      ],
    }))
    return response.task
  }

  const updateTask = async (id, updatedData) => {
    const response = await updateTaskAPI(id, updatedData)
    if (!response.task) {
      throw new Error('Backend response must contain a task.')
    }
    setTaskState((previous) => ({
      ownerId,
      tasks:
        previous.ownerId === ownerId
          ? previous.tasks.map((task) =>
              String(task._id || task.id) === String(id)
                ? response.task
                : task,
            )
          : [],
    }))
    return response.task
  }

  const deleteTask = async (id) => {
    await deleteTaskAPI(id)
    setTaskState((previous) => ({
      ownerId,
      tasks:
        previous.ownerId === ownerId
          ? previous.tasks.filter(
              (task) => String(task._id || task.id) !== String(id),
            )
          : [],
    }))
  }

  const getTaskById = (id) =>
    tasks.find((task) => String(task._id || task.id) === String(id))

  const loadTaskById = useCallback(
    async (id) => {
      const response = await fetchTaskById(id)
      if (!response.task) {
        throw new Error('Backend response must contain a task.')
      }
      setTaskState((previous) => {
        const previousTasks =
          previous.ownerId === ownerId ? previous.tasks : []
        const exists = previousTasks.some(
          (task) => String(task._id || task.id) === String(id),
        )
        return {
          ownerId,
          tasks: exists
            ? previousTasks.map((task) =>
                String(task._id || task.id) === String(id)
                  ? response.task
                  : task,
              )
            : [response.task, ...previousTasks],
        }
      })
      return response.task
    },
    [ownerId],
  )

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        refreshTasks,
        createTask,
        updateTask,
        deleteTask,
        getTaskById,
        loadTaskById,
      }}
    >
      {children}
    </TaskContext.Provider>
  )
}
