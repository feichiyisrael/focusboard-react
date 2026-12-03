import { useEffect, useState } from 'react'
import { initialTasks } from '../data'

const STORAGE_KEY = 'focusboard-tasks'

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    // ignore corrupt data and fall back to seed
  }
  return initialTasks
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => {
    const newTask = {
      id: `task-${Date.now()}`,
      ...task,
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const updateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const toggleDone = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === 'Done' ? 'Todo' : 'Done' }
          : t
      )
    )
  }

  return { tasks, addTask, updateTask, deleteTask, toggleDone }
      }
