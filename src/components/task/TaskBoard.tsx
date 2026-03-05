"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Task, TaskStatus } from "@/types/database"
import { MoreVertical, Trash2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { UpdateTaskDialog } from "./UpdateTaskDialog"

interface TaskBoardProps {
  initialTasks: Task[]
}

const COLUMNS: { status: TaskStatus; title: string; color: string; borderColor: string; headerColor: string }[] = [
  { status: "todo", title: "To Do", color: "bg-gray-50", borderColor: "border-gray-200", headerColor: "bg-gray-100" },
  { status: "in_progress", title: "In Progress", color: "bg-blue-50", borderColor: "border-blue-200", headerColor: "bg-blue-100" },
  { status: "done", title: "Done", color: "bg-green-50", borderColor: "border-green-200", headerColor: "bg-green-100" },
]

export default function TaskBoard({ initialTasks }: TaskBoardProps) {
  const supabase = createClient()
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const moveTask = async (taskId: string, newStatus: TaskStatus) => {
    // Optimistic update
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, status: newStatus } : t
    ))

    // Update in database
    await supabase
      .from("tasks")
      .update({ status: newStatus })
      .eq("id", taskId)
  }

  const deleteTask = async (taskId: string) => {
    setTasks(tasks.filter(t => t.id !== taskId))
    await supabase.from("tasks").delete().eq("id", taskId)
  }

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(t => t.status === status)
  }

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200"
      case "medium":
        return "bg-amber-100 text-amber-700 border-amber-200"
      case "low":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-3 min-w-[800px]">
      {COLUMNS.map((column) => (
        <div key={column.status} className="space-y-3">
          {/* Column Header */}
          <div className={`flex items-center justify-between p-3 rounded-t-lg ${column.headerColor}`}>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-gray-800">{column.title}</h3>
              <span className="bg-white/50 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium">
                {getTasksByStatus(column.status).length}
              </span>
            </div>
          </div>
          
          {/* Tasks Container */}
          <Card className={`${column.color} border-x border-b ${column.borderColor} rounded-t-none`}>
            <CardContent className="p-3 space-y-3 min-h-[200px]">
              {getTasksByStatus(column.status).map((task) => (
                <Card key={task.id} className="p-3 shadow-sm bg-white border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 space-y-2">
                      <p className="font-medium text-gray-800">{task.title}</p>
                      {task.description && (
                        <p className="text-sm text-gray-500 line-clamp-2">
                          {task.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 flex-wrap">
                        {task.priority && (
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                        )}
                        {task.due_date && (
                          <span className="text-xs text-gray-400">
                            Due: {new Date(task.due_date).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <div className="px-2 py-1.5 text-xs font-medium text-gray-500">Move to</div>
                        {column.status !== "todo" && (
                          <DropdownMenuItem onClick={() => moveTask(task.id, "todo")}>
                            <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                            To Do
                          </DropdownMenuItem>
                        )}
                        {column.status !== "in_progress" && (
                          <DropdownMenuItem onClick={() => moveTask(task.id, "in_progress")}>
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                            In Progress
                          </DropdownMenuItem>
                        )}
                        {column.status !== "done" && (
                          <DropdownMenuItem onClick={() => moveTask(task.id, "done")}>
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            Done
                          </DropdownMenuItem>
                        )}
                        <div className="h-px bg-gray-200 my-1" />
                        <UpdateTaskDialog 
                          task={task} 
                          onUpdate={(updated) => {
                            setTasks(tasks.map(t => t.id === task.id ? updated : t))
                          }} 
                        />
                        <DropdownMenuItem 
                          className="text-red-600 focus:text-red-600"
                          onClick={() => deleteTask(task.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </Card>
              ))}
              {getTasksByStatus(column.status).length === 0 && (
                <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                  <p className="text-sm">No tasks</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  )
}

