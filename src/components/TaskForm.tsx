import { useState, type FormEvent } from 'react'
import type { Priority } from '../types/task'
import { PRIORITY_LABELS } from '../types/task'

interface TaskFormProps {
  onAdd: (title: string, priority: Priority) => boolean
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (onAdd(title, priority)) {
      setTitle('')
      setPriority('medium')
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
