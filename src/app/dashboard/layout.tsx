import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  LayoutDashboard, 
  FolderKanban, 
  CheckSquare, 
  LogOut,
  Menu,
  Zap
} from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

function SidebarNav() {
  return (
    <nav className="space-y-2">
      <Link href="/dashboard">
        <Button 
          variant="ghost" 
          className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-colors"
        >
          <LayoutDashboard className="mr-2 h-4 w-4" />
          Dashboard
        </Button>
      </Link>
      <Link href="/dashboard/projects">
        <Button 
          variant="ghost" 
          className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-colors"
        >
          <FolderKanban className="mr-2 h-4 w-4" />
          Projects
        </Button>
      </Link>
      <Link href="/dashboard/tasks">
        <Button 
          variant="ghost" 
          className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-colors"
        >
          <CheckSquare className="mr-2 h-4 w-4" />
          Tasks
        </Button>
      </Link>
    </nav>
  )
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 px-4 md:px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent hidden sm:block">
              SepVanced
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <span className="text-sm text-gray-600 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
              {user.email}
            </span>
            <form action="/auth/signout" method="post">
              <Button 
                variant="ghost" 
                size="sm" 
                type="submit"
                className="hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign out
              </Button>
            </form>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-white">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between pb-4 border-b">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                        <Zap className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-lg font-bold text-blue-700">SepVanced</span>
                    </div>
                  </div>
                  <div className="flex-1 py-4">
                    <SidebarNav />
                  </div>
                  <div className="pt-4 border-t">
                    <p className="text-xs text-gray-500 mb-2 truncate">{user.email}</p>
                    <form action="/auth/signout" method="post" className="w-full">
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        type="submit"
                        className="w-full"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign out
                      </Button>
                    </form>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 bg-white/60 backdrop-blur-sm border-r border-blue-100 min-h-[calc(100vh-73px)] p-4">
          <SidebarNav />
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

