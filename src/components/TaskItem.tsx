import { useEffect, useState } from 'react'
import type { Task } from '../types/task'
import { PRIORITY_LABELS } from '../types/task'
import { formatDisplayDate } from '../utils/date'

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (
    id: string,
    updates: { title?: string; dueDate?: string | null },
  ) => boolean
}

export function TaskItem({ task, onToggle, onDelete, onUpdate }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)
  const [draftDueDate, setDraftDueDate] = useState(task.dueDate ?? '')

  useEffect(() => {
    if (!isEditing) {
      setDraft(task.title)
      setDraftDueDate(task.dueDate ?? '')
    }
  }, [task.title, task.dueDate, isEditing])

  const saveEdit = () => {
    if (
      onUpdate(task.id, {
        title: draft,
        dueDate: draftDueDate || null,
      })
    ) {
      setIsEditing(false)
    }
  }

  const cancelEdit = () => {
    setDraft(task.title)
    setDraftDueDate(task.dueDate ?? '')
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
          <>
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
            <input
              type="date"
              className="date-input"
              value={draftDueDate}
              onChange={(event) => setDraftDueDate(event.target.value)}
              aria-label="Edit due date"
            />
          </>
        ) : (
          <>
            <span className="task-title">{task.title}</span>
            <div className="task-meta">
              <span className={`priority-badge priority-${task.priority}`}>
                {PRIORITY_LABELS[task.priority]}
              </span>
              {task.dueDate && (
                <span className="due-date-badge">
                  {formatDisplayDate(task.dueDate)}
                </span>
              )}
            </div>
          </>
        )}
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
              onClick={() => setIsEditing(true)}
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
