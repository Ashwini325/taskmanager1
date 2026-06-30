import { useEffect, useState, type FormEvent } from 'react'
import type { Priority } from '../types/task'
import { PRIORITY_LABELS } from '../types/task'

interface TaskFormProps {
  selectedDate: string | null
  onAdd: (title: string, priority: Priority, dueDate: string | null) => boolean
}

export function TaskForm({ selectedDate, onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState(selectedDate ?? '')

  useEffect(() => {
    setDueDate(selectedDate ?? '')
  }, [selectedDate])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (onAdd(title, priority, dueDate || null)) {
      setTitle('')
      setPriority('medium')
      setDueDate(selectedDate ?? '')
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="What needs to be done?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        aria-label="New task"
        autoComplete="off"
      />
      <input
        type="date"
        className="date-input"
        value={dueDate}
        onChange={(event) => setDueDate(event.target.value)}
        aria-label="Due date"
      />
      <select
        className="priority-select"
        value={priority}
        onChange={(event) => setPriority(event.target.value as Priority)}
        aria-label="Priority"
      >
        {(Object.keys(PRIORITY_LABELS) as Priority[]).map((value) => (
          <option key={value} value={value}>
            {PRIORITY_LABELS[value]}
          </option>
        ))}
      </select>
      <button type="submit" className="btn btn-primary">
        Add task
      </button>
    </form>
  )
}
