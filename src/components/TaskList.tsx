import type { Task } from '../types/task'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (
    id: string,
    updates: { title?: string; dueDate?: string | null },
  ) => boolean
  emptyMessage?: string
}

export function TaskList({
  tasks,
  onToggle,
  onDelete,
  onUpdate,
  emptyMessage = 'Add one above to get started.',
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks here yet.</p>
        <span>{emptyMessage}</span>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}
