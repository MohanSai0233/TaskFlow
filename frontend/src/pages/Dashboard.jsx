import { useEffect, useState } from 'react'

import ProgressCard from '../components/dashboard/ProgressCard'
import RecentTasks from '../components/dashboard/RecentTasks'
import StatsGrid from '../components/dashboard/StatsGrid'
import WelcomeSection from '../components/dashboard/WelcomeSection'
import Loader from '../components/Loader'
import { useAuth } from '../hooks/useAuth'
import { useTasks } from '../hooks/useTasks'
import { getTaskStats } from '../services/taskService'

function Dashboard() {
  const { user } = useAuth()
  const { tasks, loading, error } = useTasks()
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  })

  useEffect(() => {
    let cancelled = false

    getTaskStats()
      .then((response) => {
        if (!cancelled && response.stats) setStats(response.stats)
      })
      .catch(() => {
        if (!cancelled) {
          setStats({
            total: tasks.length,
            pending: tasks.filter((task) => task.status === 'pending').length,
            inProgress: tasks.filter((task) => task.status === 'in-progress').length,
            completed: tasks.filter((task) => task.status === 'completed').length,
          })
        }
      })

    return () => {
      cancelled = true
    }
  }, [tasks])

  if (loading && tasks.length === 0) {
    return <Loader message="Loading your dashboard..." />
  }

  return (
    <div className="dashboard-page">
      {error && <p className="auth-error" role="alert">{error}</p>}
      <WelcomeSection user={user} />
      <StatsGrid stats={stats} />

      <div className="dashboard-content-grid">
        <RecentTasks tasks={tasks} />
        <ProgressCard stats={stats} />
      </div>
    </div>
  )
}

export default Dashboard
