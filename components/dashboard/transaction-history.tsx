"use client"

import { useState } from "react"
import { ArrowUpRight, ArrowDownLeft } from "lucide-react"

interface Transaction {
  id: string
  type: "sent" | "received"
  amount: number
  recipient: string
  date: string
  status: "completed" | "pending"
}

export function TransactionHistory() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: "1",
      type: "sent",
      amount: 50,
      recipient: "John Merchant",
      date: "2024-10-20",
      status: "completed",
    },
    {
      id: "2",
      type: "received",
      amount: 100,
      recipient: "Sarah Store",
      date: "2024-10-19",
      status: "completed",
    },
    {
      id: "3",
      type: "sent",
      amount: 25,
      recipient: "Mike Shop",
      date: "2024-10-18",
      status: "completed",
    },
  ])

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
      <div className="p-6 border-b border-slate-700">
        <h3 className="text-white font-bold text-lg">Recent Transactions</h3>
      </div>

      <div className="divide-y divide-slate-700">
        {transactions.length === 0 ? (
          <div className="p-8 text-center text-slate-400">No transactions yet</div>
        ) : (
          transactions.map((tx) => (
            <div key={tx.id} className="p-4 hover:bg-slate-700/50 transition flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${tx.type === "sent" ? "bg-red-500/10" : "bg-green-500/10"}`}>
                  {tx.type === "sent" ? (
                    <ArrowUpRight className="w-5 h-5 text-red-400" />
                  ) : (
                    <ArrowDownLeft className="w-5 h-5 text-green-400" />
                  )}
                </div>
                <div>
                  <p className="text-white font-semibold">{tx.recipient}</p>
                  <p className="text-slate-400 text-sm">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${tx.type === "sent" ? "text-red-400" : "text-green-400"}`}>
                  {tx.type === "sent" ? "-" : "+"}${tx.amount}
                </p>
                <p className="text-slate-400 text-xs capitalize">{tx.status}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
