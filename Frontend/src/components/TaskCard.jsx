import React from 'react'

export default function TaskCard({ task, onMarkDone, onEdit, onDelete }) {
  const statusColor = task.status === 'Completed' ? 'bg-green-100 text-green-800' : task.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow flex justify-between items-start">
      <div>
        <div className="font-semibold text-lg">{task.title}</div>
        <div className="text-sm text-gray-500 dark:text-gray-300">Assigned to: {task.assignedTo || '—'}</div>
        <div className="text-sm text-gray-500 dark:text-gray-300">Due: {task.dueDate || '—'}</div>
      </div>
      <div className="flex flex-col items-end space-y-2">
        <div className={`px-2 py-1 rounded-full text-xs ${statusColor}`}>{task.status}</div>
        <div className="flex space-x-2">
          {onMarkDone && <button onClick={() => onMarkDone(task)} className="text-sm bg-blue-500 text-white px-2 py-1 rounded">Mark Done</button>}
          {onEdit && <button onClick={() => onEdit(task)} className="text-sm px-2 py-1 border rounded">Edit</button>}
          {onDelete && <button onClick={() => onDelete(task.id)} className="text-sm text-red-500">Delete</button>}
        </div>
      </div>
    </div>
  )
}
