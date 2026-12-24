import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'

function Navbar({ isMenuOpen, onMenuClick }) {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const avatar = user?.name?.trim().charAt(0).toUpperCase() || 'U'

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="menu-button"
          onClick={onMenuClick}
          aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-sidebar"
        >
          ☰
        </button>

        <Link to="/dashboard" className="navbar-brand">
          <span className="brand-icon">T</span>
          <span>TaskFlow</span>
        </Link>
      </div>

      <div className="navbar-right">
        <Link to="/profile" className="user-profile">
          <div className="user-avatar">{avatar}</div>

          <div className="user-info">
            <span className="user-name">{user?.name || 'User'}</span>
            <span className="user-role">Workspace member</span>
          </div>
        </Link>
        <button
          type="button"
          className="navbar-logout"
          onClick={handleLogout}
        >
          Log out
        </button>
      </div>
    </header>
  )
}

export default Navbar
