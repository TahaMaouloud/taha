"use client"

import { Send, QrCode, Plus, TrendingUp } from "lucide-react"
import { useRouter } from "next/navigation"

export function QuickActions() {
  const router = useRouter()

  const actions = [
    { icon: Send, label: "Send", color: "bg-blue-500/10 text-blue-400", action: () => router.push("/dashboard/send") },
    {
      icon: QrCode,
      label: "Scan",
      color: "bg-purple-500/10 text-purple-400",
      action: () => router.push("/dashboard/qr-code?tab=scan"),
    },
    { icon: Plus, label: "Add Money", color: "bg-green-500/10 text-green-400", action: () => {} },
    {
      icon: TrendingUp,
      label: "Request",
      color: "bg-orange-500/10 text-orange-400",
      action: () => router.push("/dashboard/request"),
    },
  ]

  return (
    <div className="grid grid-cols-4 gap-3">
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <button
            key={action.label}
            onClick={action.action}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl ${action.color} hover:opacity-80 transition`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs font-medium text-center">{action.label}</span>
          </button>
        )
      })}
    </div>
  )
}
