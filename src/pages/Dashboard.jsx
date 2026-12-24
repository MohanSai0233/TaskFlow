import ProgressCard from '../components/dashboard/ProgressCard'
import RecentTasks from '../components/dashboard/RecentTasks'
import StatsGrid from '../components/dashboard/StatsGrid'
import WelcomeSection from '../components/dashboard/WelcomeSection'
import { useAuth } from '../hooks/useAuth'

const sampleTasks = [
  {
    id: '1',
    title: 'Design the login page',
    status: 'completed',
    dueDate: '2026-12-20',
    createdAt: '2026-12-15T09:00:00',
  },
  {
    id: '2',
    title: 'Build dashboard UI',
    status: 'in-progress',
    dueDate: '2026-12-28',
    createdAt: '2026-12-18T10:30:00',
  },
  {
    id: '3',
    title: 'Connect authentication API',
    status: 'pending',
    dueDate: '2026-12-30',
    createdAt: '2026-12-19T11:00:00',
  },
  {
    id: '4',
    title: 'Create task components',
    status: 'completed',
    dueDate: '2026-12-22',
    createdAt: '2026-12-21T08:30:00',
  },
  {
    id: '5',
    title: 'Test responsive layout',
    status: 'pending',
    dueDate: '2026-12-31',
    createdAt: '2026-12-22T12:00:00',
  },
]

function Dashboard() {
  const { user } = useAuth()

  const stats = {
    total: sampleTasks.length,
    pending: sampleTasks.filter((task) => task.status === 'pending').length,
    inProgress: sampleTasks.filter((task) => task.status === 'in-progress')
      .length,
    completed: sampleTasks.filter((task) => task.status === 'completed').length,
  }

  return (
    <div className="dashboard-page">
      <WelcomeSection user={user} />
      <StatsGrid stats={stats} />

      <div className="dashboard-content-grid">
        <RecentTasks tasks={sampleTasks} />
        <ProgressCard stats={stats} />
      </div>
    </div>
  )
}

export default Dashboard
