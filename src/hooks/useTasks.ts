import { useEffect, useState } from 'react'
import type { Filter, Priority, Task } from '../types/task'

const STORAGE_KEY = 'task-manager-tasks'

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Task[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveTasks(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function createId() {
  return crypto.randomUUID()
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks())
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (title: string, priority: Priority) => {
    const trimmed = title.trim()
    if (!trimmed) return false

    setTasks((current) => [
      {
        id: createId(),
        title: trimmed,
        completed: false,
        priority,
        createdAt: new Date().toISOString(),
      },
      ...current,
    ])
    return true
  }

  const toggleTask = (id: string) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const deleteTask = (id: string) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  const editTask = (id: string, title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return false

    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, title: trimmed } : task,
      ),
    )
    return true
  }

  const clearCompleted = () => {
    setTasks((current) => current.filter((task) => !task.completed))
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const activeCount = tasks.filter((task) => !task.completed).length
  const completedCount = tasks.length - activeCount

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount: tasks.length,
  }
}
