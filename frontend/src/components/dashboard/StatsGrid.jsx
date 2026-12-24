import StatsCard from './StatsCard'

function StatsGrid({ stats }) {
  const cards = [
    {
      title: 'Total Tasks',
      value: stats.total,
      description: 'All tasks',
      icon: '▤',
      color: 'purple',
    },
    {
      title: 'Pending',
      value: stats.pending,
      description: 'Not started',
      icon: '◷',
      color: 'orange',
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      description: 'Being worked on',
      icon: '↗',
      color: 'blue',
    },
    {
      title: 'Completed',
      value: stats.completed,
      description: 'Finished tasks',
      icon: '✓',
      color: 'green',
    },
  ]

  return (
    <section className="stats-grid" aria-label="Task statistics">
      {cards.map((card) => (
        <StatsCard key={card.title} {...card} />
      ))}
    </section>
  )
}

export default StatsGrid
