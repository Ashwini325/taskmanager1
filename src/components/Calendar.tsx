import { useMemo, useState } from 'react'
import type { Task } from '../types/task'
import {
  getCalendarGrid,
  getMonthLabel,
  todayKey,
  toDateKey,
} from '../utils/date'

interface CalendarProps {
  tasks: Task[]
  selectedDate: string | null
  onSelectDate: (date: string | null) => void
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function Calendar({ tasks, selectedDate, onSelectDate }: CalendarProps) {
  const today = todayKey()
  const initial = selectedDate ? parseDateKeySafe(selectedDate) : new Date()
  const [viewYear, setViewYear] = useState(initial.getFullYear())
  const [viewMonth, setViewMonth] = useState(initial.getMonth())

  const taskCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const task of tasks) {
      if (!task.dueDate) continue
      counts[task.dueDate] = (counts[task.dueDate] ?? 0) + 1
    }
    return counts
  }, [tasks])

  const cells = getCalendarGrid(viewYear, viewMonth)

  const shiftMonth = (offset: number) => {
    const next = new Date(viewYear, viewMonth + offset, 1)
    setViewYear(next.getFullYear())
    setViewMonth(next.getMonth())
  }

  const handleDayClick = (date: Date) => {
    const key = toDateKey(date)
    onSelectDate(selectedDate === key ? null : key)
  }

  return (
    <section className="calendar-panel">
      <div className="calendar-header">
        <div>
          <h2>Calendar</h2>
          <p className="calendar-subtitle">
            {selectedDate
              ? `Showing tasks for ${formatSelectedDate(selectedDate)}`
              : 'Pick a day to filter tasks'}
          </p>
        </div>
        <div className="calendar-nav">
          <button
            type="button"
            className="btn btn-ghost calendar-nav-btn"
            onClick={() => shiftMonth(-1)}
            aria-label="Previous month"
          >
            ‹
          </button>
          <span className="calendar-month">{getMonthLabel(viewYear, viewMonth)}</span>
          <button
            type="button"
            className="btn btn-ghost calendar-nav-btn"
            onClick={() => shiftMonth(1)}
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>

      <div className="calendar-grid" role="grid" aria-label="Task calendar">
        {WEEKDAYS.map((day) => (
          <span key={day} className="calendar-weekday" role="columnheader">
            {day}
          </span>
        ))}

        {cells.map((date, index) => {
          if (!date) {
            return <span key={`empty-${index}`} className="calendar-day empty" />
          }

          const key = toDateKey(date)
          const count = taskCounts[key] ?? 0
          const isSelected = selectedDate === key
          const isToday = key === today

          return (
            <button
              key={key}
              type="button"
              className={`calendar-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
              onClick={() => handleDayClick(date)}
              aria-label={`${date.toLocaleDateString()}${count ? `, ${count} tasks` : ''}`}
              aria-pressed={isSelected}
            >
              <span className="calendar-day-number">{date.getDate()}</span>
              {count > 0 && (
                <span className="calendar-day-count" aria-hidden="true">
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="calendar-actions">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            const now = new Date()
            setViewYear(now.getFullYear())
            setViewMonth(now.getMonth())
            onSelectDate(todayKey())
          }}
        >
          Today
        </button>
        {selectedDate && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => onSelectDate(null)}
          >
            Show all dates
          </button>
        )}
      </div>
    </section>
  )
}

function parseDateKeySafe(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function formatSelectedDate(key: string): string {
  return parseDateKeySafe(key).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}
