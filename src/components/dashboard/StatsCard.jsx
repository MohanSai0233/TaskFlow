function StatsCard({ title, value, description, icon, color }) {
  return (
    <div className="stats-card">
      <div className="stats-card-top">
        <span className={`stats-icon ${color}`} aria-hidden="true">
          {icon}
        </span>
        <span className="stats-description">{description}</span>
      </div>

      <h2>{value}</h2>
      <p>{title}</p>
    </div>
  )
}

export default StatsCard
