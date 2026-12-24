import ProgressCard from '../components/dashboard/ProgressCard'
import RecentTasks from '../components/dashboard/RecentTasks'
import StatsGrid from '../components/dashboard/StatsGrid'
import WelcomeSection from '../components/dashboard/WelcomeSection'
import Loader from '../components/Loader'
import { useAuth } from '../hooks/useAuth'
import { useTasks } from '../hooks/useTasks'

function Dashboard() {
  const { user } = useAuth()
  const { tasks, loading, error } = useTasks()

  if (loading && tasks.length === 0) {
    return <Loader message="Loading your dashboard..." />
  }

  const stats = {
    total: tasks.length,
    pending: tasks.filter((task) => task.status === 'pending').length,
    inProgress: tasks.filter((task) => task.status === 'in-progress')
      .length,
    completed: tasks.filter((task) => task.status === 'completed').length,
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
