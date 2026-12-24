import { NavLink } from 'react-router-dom'

const navigation = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: '⌂',
    end: true,
  },
  {
    name: 'My Tasks',
    path: '/tasks',
    icon: '▤',
    end: true,
  },
  {
    name: 'Create Task',
    path: '/tasks/new',
    icon: '+',
  },
  {
    name: 'Profile',
    path: '/profile',
    icon: '◎',
  },
]

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}

      <aside
        id="primary-sidebar"
        className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}
      >
        <div className="sidebar-heading">
          <span>WORKSPACE</span>
        </div>

        <nav className="sidebar-nav" aria-label="Workspace navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <span className="sidebar-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>TaskFlow</p>
          <span>Organize. Prioritize. Complete.</span>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
