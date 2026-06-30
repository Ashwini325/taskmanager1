import { Calendar } from './components/Calendar'
import { TaskFilters } from './components/TaskFilters'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { useTasks } from './hooks/useTasks'
import './App.css'

function App() {
  const {
    allTasks,
    tasks,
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
    totalCount,
  } = useTasks()

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Stay organized</p>
          <h1>Task Manager</h1>
          <p className="subtitle">
            Plan tasks on the calendar, set priorities, and track what is done.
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

      <div className="app-layout">
        <Calendar
          tasks={allTasks}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        <main className="app-main">
          <TaskForm selectedDate={selectedDate} onAdd={addTask} />
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
            emptyMessage={
              selectedDate
                ? 'No tasks scheduled for this day.'
                : 'Add one above to get started.'
            }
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
    </div>
  )
}

export default App
