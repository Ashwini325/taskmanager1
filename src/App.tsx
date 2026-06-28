import { TaskFilters } from './components/TaskFilters'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { useTasks } from './hooks/useTasks'
import './App.css'

function App() {
  const {
    tasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount,
  } = useTasks()

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Stay organized</p>
          <h1>Task Manager</h1>
          <p className="subtitle">
            Capture tasks, set priorities, and track what is done.
          </p>
        </div>
        <div className="stats-card">
          <div>
            <strong>{totalCount}</strong>
            <span>Total</span>
          </div>
          <div>
            <strong>{activeCount}</strong>
            <span>Active</span>
          </div>
          <div>
            <strong>{completedCount}</strong>
            <span>Done</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        <TaskForm onAdd={addTask} />
        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
        {totalCount > 0 && (
          <TaskFilters
            filter={filter}
            activeCount={activeCount}
            completedCount={completedCount}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
          />
        )}
      </main>
    </div>
  )
}

export default App
