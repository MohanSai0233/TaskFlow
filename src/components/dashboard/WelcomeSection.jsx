import { Link } from 'react-router-dom'

function WelcomeSection({ user }) {
  return (
    <section className="welcome-section">
      <div>
        <p className="welcome-label">WORKSPACE OVERVIEW</p>
        <h1>Welcome back, {user?.name || 'User'}!</h1>
        <p>Here&apos;s what&apos;s happening with your tasks today.</p>
      </div>

      <div className="welcome-actions">
        <Link to="/tasks" className="secondary-button">
          View Tasks
        </Link>
        <Link to="/tasks/new" className="primary-button">
          + Create Task
        </Link>
      </div>
    </section>
  )
}

export default WelcomeSection
