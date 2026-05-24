export interface Task {
  id: string
  title: string
  description: string

  progress: number
  target: number
  unit: TaskUnit

  deadline: string // ISO string 
  createdAt: string
  updatedAt: string

  status: TaskStatus
  category?: string
  tags?: string[]

  // Для расчётов (можно вычислять на лету, но иногда удобно кэшировать)
  dailyTarget?: number // сколько нужно делать в день
  estimatedDaysLeft?: number
}

export type TaskUnit =
  | 'lessons'
  | 'minutes'
  | 'hours'
  | 'pages'
  | 'words'
  | 'exercises'
  | 'percent'
  | 'custom' // если нужно совсем произвольное

export type TaskStatus = 'planned' | 'in_progress' | 'completed' | 'paused' | 'cancelled'

export type TaskForm = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>