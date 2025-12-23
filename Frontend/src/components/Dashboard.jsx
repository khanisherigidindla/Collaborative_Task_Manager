import React, { useEffect, useState } from 'react'
import api from '../api'
import { useAuthStore } from '../stores/authStore'
import { Link } from 'react-router-dom'
import TaskCard from './TaskCard'

export default function Dashboard() {
  const { user } = useAuthStore()
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get('/tasks')
        setTasks(res.data || [])
      } catch (err) {
        setTasks([])
      }
    }
    load()
  }, [])

  const assignedTasks = tasks.filter((t) => user && String(t.assignedTo) === String(user.id))
  const createdTasks = tasks.filter((t) => user && String(t.createdBy) === String(user.id))

  return (
    <div className="container-max mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Link to="/tasks" className="bg-blue-500 text-white px-4 py-2 rounded-md">Manage Tasks</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="p-6 bg-white rounded shadow">
          <h2 className="text-xl font-semibold mb-3">My Tasks</h2>
          {assignedTasks.length === 0 ? (
            <p className="text-gray-500">No tasks assigned to you.</p>
          ) : (
            <div className="space-y-3">{assignedTasks.map((task) => <TaskCard key={task.id} task={task} />)}</div>
          )}
        </section>

        {user && user.role === 'Manager' && (
          <section className="p-6 bg-white rounded shadow">
            <h2 className="text-xl font-semibold mb-3">Tasks I Created</h2>
            {createdTasks.length === 0 ? (
              <p className="text-gray-500">No tasks created yet.</p>
            ) : (
              <div className="space-y-3">{createdTasks.map((task) => <TaskCard key={task.id} task={task} />)}</div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
