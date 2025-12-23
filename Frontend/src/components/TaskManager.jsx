import React, { useEffect, useState } from 'react'
import api from '../api'
import { useAuthStore } from '../stores/authStore'

export default function TaskManager() {
  const { user } = useAuthStore()
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState({ title: '', description: '', assignedTo: '' })

  // Load tasks from API and set state
  async function loadTasks() {
    try {
      const res = await api.get('/tasks')
      setTasks(res.data || [])
    } catch (err) {
      console.log('Failed to load tasks', err.message)
      setTasks([])
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  // Handle form field changes
  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // Create a new task (Managers only)
  async function handleCreate(e) {
    e.preventDefault()
    if (!user) return
    try {
      await api.post('/tasks', { ...form })
      setForm({ title: '', description: '', assignedTo: '' })
      await loadTasks()
    } catch (err) {
      console.log('Create failed', err.message)
    }
  }

  // Delete task by id
  async function handleDelete(taskId) {
    try {
      await api.delete(`/tasks/${taskId}`)
      await loadTasks()
    } catch (err) {
      console.log('Delete failed', err.message)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Task Management</h1>

      {user && user.role === 'Manager' && (
        <form onSubmit={handleCreate} className="mb-4 p-4 bg-white dark:bg-gray-900 rounded">
          <input name="title" className="w-full mb-2 p-2 border" placeholder="Title" value={form.title} onChange={handleChange} />
          <textarea name="description" className="w-full mb-2 p-2 border" placeholder="Description" value={form.description} onChange={handleChange} />
          <input name="assignedTo" className="w-full mb-2 p-2 border" placeholder="Assign to (user id)" value={form.assignedTo} onChange={handleChange} />
          <button className="bg-blue-500 text-white px-3 py-1 rounded">Create</button>
        </form>
      )}

      <div className="grid gap-2">
        {tasks.map((t) => (
          <div key={t.id} className="p-3 bg-white dark:bg-gray-900 rounded flex justify-between">
            <div>
              <div className="font-medium">{t.title}</div>
              <div className="text-sm text-gray-500">{t.status}</div>
            </div>
            <div className="space-x-2">
              <button onClick={() => handleDelete(t.id)} className="text-red-500">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
