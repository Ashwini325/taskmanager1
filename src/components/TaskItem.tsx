import { useState } from 'react'
import type { Task } from '../types/task'
import { PRIORITY_LABELS } from '../types/task'

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string) => boolean
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  const saveEdit = () => {
    if (onEdit(task.id, draft)) {
      setIsEditing(false)
    }
  }

  const cancelEdit = () => {
    setDraft(task.title)
    setIsEditing(false)
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <span className="checkmark" />
      </label>

      <div className="task-body">
        {isEditing ? (
          <input
            className="edit-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') saveEdit()
              if (event.key === 'Escape') cancelEdit()
            }}
            autoFocus
          />
        ) : (
          <span className="task-title">{task.title}</span>
        )}
        <span className={`priority-badge priority-${task.priority}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button type="button" className="btn btn-ghost" onClick={saveEdit}>
              Save
            </button>
            <button type="button" className="btn btn-ghost" onClick={cancelEdit}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setDraft(task.title)
                setIsEditing(true)
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-danger"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  )
}
