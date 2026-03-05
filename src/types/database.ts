export type TaskStatus = 'todo' | 'in_progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export interface Project {
  id: string
  name: string
  description: string | null
  owner_id: string
  created_at: string
}

export interface Task {
  id: string
  project_id: string
  owner_id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  due_date: string | null
  created_at: string
}

export interface ActivityLog {
  id: string
  user_id: string
  project_id: string | null
  task_id: string | null
  action: string
  created_at: string
}

export interface Profile {
  id: string
  name: string | null
  avatar_url: string | null
  created_at: string
}

export interface Workspace {
  id: string
  name: string
  owner: string
  created_at: string
}

