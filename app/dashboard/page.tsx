"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { WalletHeader } from "@/components/wallet/wallet-header"
import { BalanceCard } from "@/components/wallet/balance-card"
import { QuickActions } from "@/components/wallet/quick-actions"
import { RecentTransactions } from "@/components/wallet/recent-transactions"
import { StatsOverview } from "@/components/wallet/stats-overview"

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [wallet, setWallet] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const token = localStorage.getItem("token")

    if (!userData || !token) {
      router.push("/")
      return
    }

    setUser(JSON.parse(userData))

    // Initialize wallet with mock data
    setWallet({
      id: "wallet_001",
      balance: 5250.5,
      currency: "USD",
      accountNumber: "****1234",
      cardholderName: JSON.parse(userData).name,
    })

    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-20">
      <WalletHeader user={user} onLogout={handleLogout} />

      <div className="max-w-md mx-auto px-4 pt-6 space-y-6">
        <BalanceCard wallet={wallet} />
        <StatsOverview />
        <QuickActions />
        <RecentTransactions />
      </div>
    </main>
  )
}
