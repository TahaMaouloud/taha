"use client"

import { Wallet, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WalletHeaderProps {
  user: any
  onLogout: () => void
}

export function WalletHeader({ user, onLogout }: WalletHeaderProps) {
  return (
    <header className="bg-slate-800/50 backdrop-blur border-b border-slate-700 sticky top-0 z-10">
      <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">WafR</h1>
            <p className="text-xs text-slate-400">{user?.name}</p>
          </div>
        </div>
        <Button
          onClick={onLogout}
          variant="ghost"
          size="sm"
          className="text-slate-400 hover:text-red-400 hover:bg-red-500/10"
        >
          <LogOut className="w-5 h-5" />
        </Button>
      </div>
    </header>
  )
}
