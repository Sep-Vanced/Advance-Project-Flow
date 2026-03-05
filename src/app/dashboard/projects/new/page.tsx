"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, ArrowLeft, Sparkles, FolderKanban } from "lucide-react"
import Link from "next/link"

export default function NewProjectPage() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push("/login")
      return
    }

    const { error } = await supabase.from("projects").insert({
      name,
      description,
      owner_id: user.id,
    })

    if (error) {
      console.error("Error creating project:", error)
      setLoading(false)
      return
    }

    // Log activity
    await supabase.from("activity_logs").insert({
      user_id: user.id,
      action: `Created project "${name}"`,
    })

    router.push("/dashboard/projects")
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/dashboard/projects">
        <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>
      </Link>

      <Card className="border-blue-100 shadow-blue-500/10">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <FolderKanban className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Create New Project
          </CardTitle>
          <CardDescription className="text-gray-500">
            Give your project a name and description to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="name" className="text-gray-700 font-medium">Project Name</Label>
              <div className="relative">
                <Input
                  id="name"
                  placeholder="My Awesome Project"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border-blue-200 focus:border-blue-500 focus:ring-blue-500 pl-4 h-12 text-lg"
                />
              </div>
            </div>
            <div className="space-y-3">
              <Label htmlFor="description" className="text-gray-700 font-medium">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe your project goals, features, and timeline..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="border-blue-200 focus:border-blue-500 focus:ring-blue-500 resize-none"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg shadow-blue-500/25 text-lg font-medium transition-all duration-200 hover:shadow-blue-500/40"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Create Project
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

