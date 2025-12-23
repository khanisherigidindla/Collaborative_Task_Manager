import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Signup(){
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'User' })
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    try{
      await axios.post('/api/auth/signup', form)
      setMsg('Created. You can login.')
      setTimeout(()=>navigate('/login'), 800)
    }catch(e){ setMsg('Signup failed') }
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Create account</h2>
        {msg && <div className="mb-3 text-sm text-green-600">{msg}</div>}
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input className="w-full p-2 border rounded" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input className="w-full p-2 border rounded" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input className="w-full p-2 border rounded" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Role</label>
            <select className="w-full p-2 border rounded" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
              <option value="User">User</option>
              <option value="Manager">Manager</option>
            </select>
          </div>
          <div>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">Create account</button>
          </div>
        </form>
      </div>
    </div>
  )
}
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Signup(){
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'User' })
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    try{
      await axios.post('/api/auth/signup', form)
      setMsg('Created. You can login.')
      setTimeout(()=>navigate('/login'), 800)
    }catch(e){ setMsg('Signup failed') }
  }

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-900 p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Signup</h2>
      {msg && <div className="mb-2">{msg}</div>}
      <form onSubmit={submit}>
        <label className="block">Name</label>
        <input className="w-full mb-2 p-2 border" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <label className="block">Email</label>
        <input className="w-full mb-2 p-2 border" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <label className="block">Password</label>
        <input className="w-full mb-4 p-2 border" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <label className="block">Role</label>
        <select className="w-full mb-4 p-2 border" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
          <option value="User">User</option>
          <option value="Manager">Manager</option>
        </select>
        <button className="bg-green-500 text-white px-4 py-2 rounded">Create account</button>
      </form>
    </div>
  )
}
