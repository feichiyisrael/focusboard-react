import { useState } from 'react'

export default function TaskForm({ initial = null, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [owner, setOwner] = useState(initial?.owner ?? '')
  const [priority, setPriority] = useState(initial?.priority ?? 'Medium')
  const [status, setStatus] = useState(initial?.status ?? 'Todo')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({ title: title.trim(), owner: owner.trim(), priority, status })
    if (!initial) {
      setTitle('')
      setOwner('')
      setPriority('Medium')
      setStatus('Todo')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        required
      />
      <input
        value={owner}
        onChange={(e) => setOwner(e.target.value)}
        placeholder="Owner"
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Todo">To do</option>
        <option value="In progress">In progress</option>
        <option value="Done">Done</option>
      </select>
      <button type="submit">{initial ? 'Save changes' : 'Add task'}</button>
      {onCancel && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  )
}
