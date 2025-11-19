"use client"

import { Eye, EyeOff, Copy } from "lucide-react"
import { useState } from "react"

interface BalanceCardProps {
  wallet: any
}

export function BalanceCard({ wallet }: BalanceCardProps) {
  const [showBalance, setShowBalance] = useState(true)
  const [copied, setCopied] = useState(false)

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(wallet.accountNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
      <div className="flex items-center justify-between mb-8">
        <span className="text-sm font-medium opacity-90">Total Balance</span>
        <button onClick={() => setShowBalance(!showBalance)} className="p-2 hover:bg-white/10 rounded-lg transition">
          {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
        </button>
      </div>

      <div className="mb-8">
        <p className="text-4xl font-bold">{showBalance ? `$${wallet.balance.toFixed(2)}` : "••••••"}</p>
        <p className="text-sm opacity-75 mt-1">{wallet.currency}</p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/20">
        <div>
          <p className="text-xs opacity-75 mb-1">Account Number</p>
          <p className="font-mono text-sm">{wallet.accountNumber}</p>
        </div>
        <button
          onClick={handleCopyAccount}
          className="p-2 hover:bg-white/10 rounded-lg transition"
          title="Copy account number"
        >
          <Copy className="w-5 h-5" />
        </button>
      </div>

      {copied && <div className="mt-3 text-xs bg-white/20 rounded px-2 py-1 text-center">Copied to clipboard</div>}
    </div>
  )
}
