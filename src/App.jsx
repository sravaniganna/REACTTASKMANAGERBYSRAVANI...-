
import { useState, useEffect } from 'react'

const users = ['Admin', 'User1', 'User2']

export default function App() {
  const [role, setRole] = useState('Admin')
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState('')
  const [assignTo, setAssignTo] = useState('User1')

  useEffect(() => {
    const stored = localStorage.getItem('tasks')
    if (stored) setTasks(JSON.parse(stored))
  }, [])

  const save = (data) => {
    setTasks(data)
    localStorage.setItem('tasks', JSON.stringify(data))
  }

  const addTask = () => {
    if (!text) return
    save([...tasks, { text, user: assignTo, completed: false }])
    setText('')
  }

  const completeTask = (i) => {
    const copy = [...tasks]
    copy[i].completed = true
    save(copy)
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h2>Role: {role}</h2>
      <select onChange={e => setRole(e.target.value)} value={role}>
        {users.map(u => <option key={u}>{u}</option>)}
      </select>

      {role === 'Admin' && (
        <div style={{ marginTop: 20 }}>
          <input
            placeholder="Task name"
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <select onChange={e => setAssignTo(e.target.value)} value={assignTo}>
            {users.filter(u => u !== 'Admin').map(u => (
              <option key={u}>{u}</option>
            ))}
          </select>
          <button onClick={addTask}>Add Task</button>
        </div>
      )}

      <h3 style={{ marginTop: 20 }}>Tasks</h3>
      {tasks.map((t, i) => (
        (role === 'Admin' || t.user === role) && (
          <div key={i}>
            {t.text} — {t.user} — {t.completed ? 'Completed' : 'Pending'}
            {role !== 'Admin' && !t.completed && (
              <button onClick={() => completeTask(i)}>Complete</button>
            )}
          </div>
        )
      ))}
    </div>
  )
}
