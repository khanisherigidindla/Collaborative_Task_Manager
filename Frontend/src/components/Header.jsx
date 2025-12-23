import React from 'react'
import { useThemeStore } from '../stores/themeStore'
import { useAuthStore } from '../stores/authStore'
import { Link, useNavigate } from 'react-router-dom'

const Header = () => {
  const { darkMode, toggleDarkMode } = useThemeStore()
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="bg-white dark:bg-gray-800 shadow">
      <div className="container container-max mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/dashboard" className="text-xl font-semibold text-gray-900 dark:text-white">
          Collaborative Task Manager
        </Link>

        <div className="flex items-center space-x-3">
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="p-2 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {user ? (
            <>
              <span className="hidden sm:inline text-sm text-gray-700 dark:text-gray-200">Welcome, {user.name}</span>
              <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <Link to="/login" className="text-sm text-blue-600">Login</Link>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
