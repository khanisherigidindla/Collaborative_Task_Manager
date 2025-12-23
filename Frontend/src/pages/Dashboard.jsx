import React from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'))

  if (!user) window.location.href = '/'

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between mb-6">
        <h2 className="text-xl font-bold">
          {user.role === 'manager' ? 'Manager' : 'User'} Dashboard
        </h2>
        <button
          onClick={() => {
            localStorage.clear()
            window.location.href = '/'
          }}
          className="text-red-600"
        >
          Logout
        </button>
      </div>

      <Link to="/tasks" className="block bg-blue-500 text-white p-3 w-60 rounded mb-3">
        View Tasks
      </Link>

      {user.role === 'manager' && (
        <Link to="/create-task" className="block bg-green-500 text-white p-3 w-60 rounded">
          Create Task
        </Link>
      )}
    </div>
  )
}
