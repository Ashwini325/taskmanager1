export type Priority = 'low' | 'medium' | 'high'
export type Filter = 'all' | 'active' | 'completed'

export interface Task {
  id: string
  title: string
  completed: boolean
  priority: Priority
  dueDate: string | null
  createdAt: string
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}
