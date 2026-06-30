import { useEffect, useState } from 'react'
import type { Filter, Priority, Task } from '../types/task'

const STORAGE_KEY = 'task-manager-tasks'

function normalizeTask(task: Task): Task {
  return {
    ...task,
    dueDate: task.dueDate ?? null,
  }
}

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Task[]
    return Array.isArray(parsed) ? parsed.map(normalizeTask) : []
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
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (
    title: string,
    priority: Priority,
    dueDate: string | null = null,
  ) => {
    const trimmed = title.trim()
    if (!trimmed) return false

    setTasks((current) => [
      {
        id: createId(),
        title: trimmed,
        completed: false,
        priority,
        dueDate,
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

  const updateTask = (
    id: string,
    updates: { title?: string; dueDate?: string | null },
  ) => {
    if (updates.title !== undefined) {
      const trimmed = updates.title.trim()
      if (!trimmed) return false
    }

    setTasks((current) =>
      current.map((task) => {
        if (task.id !== id) return task
        return {
          ...task,
          ...(updates.title !== undefined ? { title: updates.title.trim() } : {}),
          ...(updates.dueDate !== undefined ? { dueDate: updates.dueDate } : {}),
        }
      }),
    )
    return true
  }

  const clearCompleted = () => {
    setTasks((current) => current.filter((task) => !task.completed))
  }

  const filteredTasks = tasks.filter((task) => {
    if (selectedDate && task.dueDate !== selectedDate) return false
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const activeCount = tasks.filter((task) => !task.completed).length
  const completedCount = tasks.length - activeCount

  return {
    allTasks: tasks,
    tasks: filteredTasks,
    filter,
    selectedDate,
    setFilter,
    setSelectedDate,
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount: tasks.length,
  }
}
