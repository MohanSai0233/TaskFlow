import { Navigate, Outlet, Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import CreateTask from './pages/CreateTask'
import Dashboard from './pages/Dashboard'
import EditTask from './pages/EditTask'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Register from './pages/Register'
import Tasks from './pages/Tasks'
import { useAuth } from './hooks/useAuth'

import './App.css'

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={
            <Navigate
              to={isAuthenticated ? '/dashboard' : '/login'}
              replace
            />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          element={
            <ProtectedRoute>
              <Layout>
                <Outlet />
              </Layout>
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/tasks/new" element={<CreateTask />} />
          <Route path="/tasks/:id/edit" element={<EditTask />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
