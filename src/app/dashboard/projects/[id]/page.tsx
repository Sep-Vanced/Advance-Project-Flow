import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowLeft, TrendingUp } from "lucide-react"
import TaskBoard from "@/components/task/TaskBoard"
import { CreateTaskDialog } from "@/components/task/CreateTaskDialog"

interface Props {
  params: Promise<{ id: string }>
}

export default async function ProjectDetailPage({ params }: Props) {
  const supabase = await createClient()
  const { id } = await params

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get project
  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .eq("owner_id", user.id)
    .single()

  if (!project) {
    redirect("/dashboard/projects")
  }

  // Get tasks
  const { data: tasks } = await supabase
    .from("tasks")
    .select("*")
    .eq("project_id", id)
    .order("created_at", { ascending: false })

  // Calculate progress
  const totalTasks = tasks?.length || 0
  const doneTasks = tasks?.filter(t => t.status === "done").length || 0
  const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/projects">
            <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
              <ArrowLeft className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
                {project.name.charAt(0).toUpperCase()}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{project.name}</h1>
            </div>
            {project.description && (
              <p className="text-gray-500 mt-1 ml-1">{project.description}</p>
            )}
          </div>
        </div>
        <CreateTaskDialog projectId={id} />
      </div>

      {/* Progress Card */}
      <Card className="border-blue-100 shadow-blue-500/5">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-gray-700">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            Project Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Progress value={progress} className="flex-1 h-3 bg-blue-100" />
            <span className="text-lg font-bold text-blue-600">{progress}%</span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            {doneTasks} of {totalTasks} tasks completed
          </p>
        </CardContent>
      </Card>

      {/* Kanban Board */}
      <div className="overflow-x-auto">
        <TaskBoard initialTasks={tasks || []} />
      </div>
    </div>
  )
}

