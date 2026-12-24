import { useState } from 'react'

import Navbar from './Navbar'
import Sidebar from './Sidebar'

function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <div className="dashboard-layout">
      <Navbar
        isMenuOpen={isSidebarOpen}
        onMenuClick={() => setIsSidebarOpen((isOpen) => !isOpen)}
      />

      <div className="layout-body">
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

        <main className="main-content">{children}</main>
      </div>
    </div>
  )
}

export default Layout
