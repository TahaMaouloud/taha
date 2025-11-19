"use client"

import { TrendingUp, TrendingDown, Wallet } from "lucide-react"

export function StatsOverview() {
  const stats = [
    {
      label: "Total Spent",
      value: "$1,245.50",
      icon: TrendingDown,
      color: "text-red-400",
      bgColor: "bg-red-500/10",
    },
    {
      label: "Total Received",
      value: "$3,750.00",
      icon: TrendingUp,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
    },
    {
      label: "This Month",
      value: "$2,504.50",
      icon: Wallet,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
    },
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.label} className={`${stat.bgColor} rounded-xl p-4 border border-slate-700`}>
            <div className="flex items-center gap-2 mb-2">
              <Icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <p className="text-xs text-slate-400 mb-1">{stat.label}</p>
            <p className="text-white font-bold text-sm">{stat.value}</p>
          </div>
        )
      })}
    </div>
  )
}
