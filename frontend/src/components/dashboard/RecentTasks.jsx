import { Link } from 'react-router-dom'

function RecentTasks({ tasks }) {
  const recentTasks = [...tasks]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5)

  return (
    <section className="dashboard-panel recent-tasks">
      <div className="panel-heading">
        <div>
          <h2>Recent Tasks</h2>
          <p>Your latest workspace activities</p>
        </div>

        <Link to="/tasks">View all</Link>
      </div>

      {recentTasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks yet.</p>
          <Link to="/tasks/new">Create your first task</Link>
        </div>
      ) : (
        <div className="task-list">
          {recentTasks.map((task) => (
            <div className="recent-task-row" key={task._id || task.id}>
              <div className="recent-task-info">
                <h3>{task.title}</h3>
                <span>
                  Due: {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString()
                    : 'Not set'}
                </span>
              </div>

              <span className={`task-status status-${task.status}`}>
                {task.status.replace('-', ' ')}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default RecentTasks
