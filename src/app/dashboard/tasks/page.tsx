import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckSquare, ArrowRight, FolderKanban } from "lucide-react"

type TaskWithProject = {
  projects?: { name: string } | null
}

export default async function TasksPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  // Get all tasks for user
  const { data: tasks } = await supabase
    .from("tasks")
    .select(`
      *,
      projects:project_id (name)
    `)
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "done":
        return "bg-green-100 text-green-700 border-green-200"
      case "in_progress":
        return "bg-blue-100 text-blue-700 border-blue-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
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

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "todo":
        return "To Do"
      case "in_progress":
        return "In Progress"
      case "done":
        return "Done"
      default:
        return status
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
          All Tasks
        </h1>
        <p className="text-gray-500 mt-1">View and manage all your tasks across projects</p>
      </div>

      <Card className="border-blue-100 shadow-blue-500/5">
        <CardHeader className="border-b border-blue-100">
          <CardTitle className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
              <CheckSquare className="h-4 w-4 text-white" />
            </div>
            Your Tasks
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {tasks && tasks.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-50/50">
                    <th className="text-left p-4 font-medium text-gray-600">Task</th>
                    <th className="text-left p-4 font-medium text-gray-600">Project</th>
                    <th className="text-left p-4 font-medium text-gray-600">Status</th>
                    <th className="text-left p-4 font-medium text-gray-600">Priority</th>
                    <th className="text-left p-4 font-medium text-gray-600">Created</th>
                    <th className="text-right p-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id} className="border-b border-blue-50 hover:bg-blue-50/30 transition-colors">
                      <td className="p-4">
                        <span className="font-medium text-gray-800">{task.title}</span>
                        {task.description && (
                          <p className="text-sm text-gray-400 line-clamp-1 max-w-xs">{task.description}</p>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <FolderKanban className="h-4 w-4 text-blue-400" />
                          <span className="text-gray-600">
                            {(task as TaskWithProject).projects?.name || "No project"}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
                          {getStatusLabel(task.status)}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                          {task.priority || "None"}
                        </span>
                      </td>
                      <td className="p-4 text-gray-500 text-sm">
                        {new Date(task.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-right">
                        <Link href={`/dashboard/projects/${task.project_id}`}>
                          <Button variant="outline" size="sm" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                            View <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <CheckSquare className="h-10 w-10 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No tasks yet</h3>
              <p className="text-gray-500 text-center mb-6 max-w-md">
                Create tasks within your projects to see them here. Start by creating a project!
              </p>
              <Link href="/dashboard/projects">
                <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                  <FolderKanban className="mr-2 h-4 w-4" />
                  Go to Projects
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

