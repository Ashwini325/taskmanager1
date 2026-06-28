import type { Filter } from '../types/task'

interface TaskFiltersProps {
  filter: Filter
  activeCount: number
  completedCount: number
  onFilterChange: (filter: Filter) => void
  onClearCompleted: () => void
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

export function TaskFilters({
  filter,
  activeCount,
  completedCount,
  onFilterChange,
  onClearCompleted,
}: TaskFiltersProps) {
  return (
    <footer className="task-footer">
      <span className="task-count">
        {activeCount} {activeCount === 1 ? 'task' : 'tasks'} left
      </span>

      <div className="filter-group" role="group" aria-label="Filter tasks">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`filter-btn ${filter === value ? 'active' : ''}`}
            onClick={() => onFilterChange(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button type="button" className="btn btn-ghost" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  )
}
