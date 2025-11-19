"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowUpRight, ArrowDownLeft } from "lucide-react"

interface Transaction {
  id: string
  type: "sent" | "received" | "expense" | "income"
  name: string
  amount: number
  timestamp: string
  status: "completed" | "pending" | "failed"
  icon: string
}

export default function TransactionsPage() {
  const router = useRouter()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [filter, setFilter] = useState<"all" | "sent" | "received" | "expense" | "income">("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load transactions from localStorage
    const storedTransactions = JSON.parse(localStorage.getItem("transactions") || "[]")

    // Map stored transactions
    const mappedTransactions = storedTransactions.map((tx: any) => ({
      id: tx.id,
      type: tx.type,
      name: tx.type === "sent" ? `Sent to ${tx.recipient}` : `Received from ${tx.sender || "Unknown"}`,
      amount: tx.amount,
      timestamp: tx.timestamp,
      status: tx.status || "completed",
      icon: tx.type === "sent" ? "📤" : "📥",
    }))

    // Mock transactions for demo
    const mockTransactions: Transaction[] = [
      {
        id: "1",
        type: "expense",
        name: "Coffee Shop",
        amount: -4.5,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        status: "completed",
        icon: "☕",
      },
      {
        id: "2",
        type: "income",
        name: "Salary Deposit",
        amount: 3500.0,
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        status: "completed",
        icon: "💼",
      },
      {
        id: "3",
        type: "expense",
        name: "Grocery Store",
        amount: -45.99,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        status: "completed",
        icon: "🛒",
      },
      {
        id: "4",
        type: "income",
        name: "Freelance Payment",
        amount: 250.0,
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        status: "completed",
        icon: "💻",
      },
      {
        id: "5",
        type: "expense",
        name: "Gas Station",
        amount: -55.0,
        timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        status: "completed",
        icon: "⛽",
      },
    ]

    setTransactions([...mappedTransactions, ...mockTransactions])
    setLoading(false)
  }, [])

  const filteredTransactions = transactions.filter((tx) => {
    if (filter === "all") return true
    return tx.type === filter
  })

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-400"
      case "pending":
        return "text-yellow-400"
      case "failed":
        return "text-red-400"
      default:
        return "text-slate-400"
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-20">
      <header className="bg-slate-800/50 backdrop-blur border-b border-slate-700 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-slate-700 rounded-lg transition text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold text-white">Transaction History</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 pt-6">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(["all", "sent", "received", "expense", "income"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition ${
                filter === f
                  ? "bg-emerald-500 text-white"
                  : "bg-slate-800 text-slate-400 hover:text-white border border-slate-700"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Transactions List */}
        {loading ? (
          <div className="text-center text-slate-400 py-8">Loading transactions...</div>
        ) : filteredTransactions.length === 0 ? (
          <div className="text-center text-slate-400 py-8">No transactions found</div>
        ) : (
          <div className="space-y-3">
            {filteredTransactions.map((tx) => (
              <div
                key={tx.id}
                className="bg-slate-800 rounded-xl p-4 border border-slate-700 hover:border-slate-600 transition cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{tx.icon}</div>
                    <div>
                      <p className="text-white font-medium text-sm">{tx.name}</p>
                      <p className="text-slate-400 text-xs">{formatDate(tx.timestamp)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end">
                      {tx.amount > 0 ? (
                        <ArrowDownLeft className="w-4 h-4 text-green-400" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 text-red-400" />
                      )}
                      <span className={`font-semibold text-sm ${tx.amount > 0 ? "text-green-400" : "text-red-400"}`}>
                        {tx.amount > 0 ? "+" : ""}
                        {Math.abs(tx.amount).toFixed(2)}
                      </span>
                    </div>
                    <p className={`text-xs mt-1 ${getStatusColor(tx.status)}`}>
                      {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
