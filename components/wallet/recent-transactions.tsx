"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowUpRight, ArrowDownLeft, ChevronRight } from "lucide-react"

interface Transaction {
  id: string
  name: string
  amount: number
  type: "expense" | "income"
  time: string
  icon: string
}

export function RecentTransactions() {
  const router = useRouter()
  const [transactions, setTransactions] = useState<Transaction[]>([])

  useEffect(() => {
    // Load transactions from localStorage
    const storedTransactions = JSON.parse(localStorage.getItem("transactions") || "[]")

    // Map stored transactions to display format
    const displayTransactions = storedTransactions.slice(0, 4).map((tx: any) => ({
      id: tx.id,
      name: tx.type === "sent" ? `Sent to ${tx.recipient}` : `Received from ${tx.sender}`,
      amount: tx.type === "sent" ? -tx.amount : tx.amount,
      type: tx.type === "sent" ? "expense" : "income",
      time: new Date(tx.timestamp).toLocaleDateString(),
      icon: tx.type === "sent" ? "📤" : "📥",
    }))

    // Combine with mock data if needed
    const mockTransactions: Transaction[] = [
      {
        id: "1",
        name: "Coffee Shop",
        amount: -4.5,
        type: "expense",
        time: "2 hours ago",
        icon: "☕",
      },
      {
        id: "2",
        name: "Salary Deposit",
        amount: 3500.0,
        type: "income",
        time: "1 day ago",
        icon: "💼",
      },
      {
        id: "3",
        name: "Grocery Store",
        amount: -45.99,
        type: "expense",
        time: "2 days ago",
        icon: "🛒",
      },
      {
        id: "4",
        name: "Freelance Payment",
        amount: 250.0,
        type: "income",
        time: "3 days ago",
        icon: "💻",
      },
    ]

    setTransactions(displayTransactions.length > 0 ? displayTransactions : mockTransactions)
  }, [])

  return (
    <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Recent Transactions</h3>
        <button
          onClick={() => router.push("/dashboard/transactions")}
          className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center gap-1 transition"
        >
          View All
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-3">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition"
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl">{tx.icon}</div>
              <div>
                <p className="text-white font-medium text-sm">{tx.name}</p>
                <p className="text-slate-400 text-xs">{tx.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {tx.type === "income" ? (
                <ArrowDownLeft className="w-4 h-4 text-green-400" />
              ) : (
                <ArrowUpRight className="w-4 h-4 text-red-400" />
              )}
              <span className={`font-semibold text-sm ${tx.type === "income" ? "text-green-400" : "text-red-400"}`}>
                {tx.type === "income" ? "+" : ""}
                {tx.amount.toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
