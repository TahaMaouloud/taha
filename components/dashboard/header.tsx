"use client"

import { useRouter } from "next/navigation"
import { LogOut, Settings, Wallet } from "lucide-react"

export function DashboardHeader({ user }: { user: any }) {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    router.push("/")
  }

  return (
    <header className="bg-slate-800/50 backdrop-blur border-b border-slate-700">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold">WafR</h1>
            <p className="text-slate-400 text-xs">Digital Wallet</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-white font-semibold">{user?.name}</p>
            <p className="text-slate-400 text-xs capitalize">{user?.userType}</p>
          </div>
          <button className="p-2 hover:bg-slate-700 rounded-lg transition text-slate-400 hover:text-white">
            <Settings className="w-5 h-5" />
          </button>
          <button
            onClick={handleLogout}
            className="p-2 hover:bg-red-500/10 rounded-lg transition text-slate-400 hover:text-red-400"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
