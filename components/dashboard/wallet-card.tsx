"use client"

import { Eye, EyeOff, Copy } from "lucide-react"
import { useState } from "react"

export function WalletCard({ user }: { user: any }) {
  const [showBalance, setShowBalance] = useState(true)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(user?.id || "")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-8 text-white shadow-xl">
      <div className="flex justify-between items-start mb-12">
        <div>
          <p className="text-emerald-100 text-sm mb-2">Total Balance</p>
          <div className="flex items-center gap-3">
            <h2 className="text-4xl font-bold">{showBalance ? `$${user?.balance?.toLocaleString()}` : "••••••"}</h2>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-2 hover:bg-emerald-700/50 rounded-lg transition"
            >
              {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <div className="text-right">
          <p className="text-emerald-100 text-xs mb-1">Wallet ID</p>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 text-sm hover:bg-emerald-700/50 px-3 py-1 rounded transition"
          >
            {user?.id?.slice(0, 8)}...
            <Copy className="w-4 h-4" />
          </button>
          {copied && <p className="text-xs mt-1">Copied!</p>}
        </div>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <p className="text-emerald-100 text-xs mb-1">Account Type</p>
          <p className="font-semibold capitalize">{user?.userType}</p>
        </div>
        <div className="text-right">
          <p className="text-emerald-100 text-xs mb-1">Member Since</p>
          <p className="font-semibold">
            {new Date().toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
    </div>
  )
}
