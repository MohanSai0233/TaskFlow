function ProgressCard({ stats }) {
  const percentage =
    stats.total === 0
      ? 0
      : Math.round((stats.completed / stats.total) * 100)

  return (
    <section className="dashboard-panel progress-card">
      <div className="panel-heading">
        <div>
          <h2>Task Progress</h2>
          <p>Your overall completion rate</p>
        </div>
        <strong>{percentage}%</strong>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Task completion"
      >
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>

      <p className="progress-caption">
        {stats.completed} of {stats.total} tasks completed
      </p>
    </section>
  )
}

export default ProgressCard
