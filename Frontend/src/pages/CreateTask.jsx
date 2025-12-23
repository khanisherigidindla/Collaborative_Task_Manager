import React from 'react'

export default function CreateTask() {
  const user = JSON.parse(localStorage.getItem('user'))
  if (!user || user.role !== 'manager') window.location.href = '/dashboard'

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-xl font-bold mb-4">Create Task</h2>

      <div className="bg-white p-4 rounded shadow w-80">
        <input className="border p-2 w-full mb-3" placeholder="Task Title" />
        <textarea className="border p-2 w-full mb-3" placeholder="Description" />
        <button className="bg-blue-600 text-white w-full p-2 rounded">Create</button>
      </div>
    </div>
  )
}
