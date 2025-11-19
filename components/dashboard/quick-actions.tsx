"use client"

import { useState } from "react"
import { Send, QrCode, Smartphone, TrendingUp } from "lucide-react"
import { SendMoneyModal } from "@/components/modals/send-money-modal"
import { QrCodeModal } from "@/components/modals/qr-code-modal"

export function QuickActions({ userType }: { userType: string }) {
  const [showSendModal, setShowSendModal] = useState(false)
  const [showQrModal, setShowQrModal] = useState(false)

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button
          onClick={() => setShowSendModal(true)}
          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl p-6 transition group"
        >
          <div className="bg-blue-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-500/20 transition">
            <Send className="w-6 h-6 text-blue-400" />
          </div>
          <p className="text-white font-semibold text-sm">Send Money</p>
          <p className="text-slate-400 text-xs mt-1">Transfer funds</p>
        </button>

        <button
          onClick={() => setShowQrModal(true)}
          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl p-6 transition group"
        >
          <div className="bg-purple-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-3 group-hover:bg-purple-500/20 transition">
            <QrCode className="w-6 h-6 text-purple-400" />
          </div>
          <p className="text-white font-semibold text-sm">{userType === "merchant" ? "My QR Code" : "Scan QR"}</p>
          <p className="text-slate-400 text-xs mt-1">{userType === "merchant" ? "Show code" : "Pay merchant"}</p>
        </button>

        <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl p-6 transition group">
          <div className="bg-green-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-3 group-hover:bg-green-500/20 transition">
            <Smartphone className="w-6 h-6 text-green-400" />
          </div>
          <p className="text-white font-semibold text-sm">Request Money</p>
          <p className="text-slate-400 text-xs mt-1">Get paid</p>
        </button>

        <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl p-6 transition group">
          <div className="bg-orange-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-500/20 transition">
            <TrendingUp className="w-6 h-6 text-orange-400" />
          </div>
          <p className="text-white font-semibold text-sm">Statistics</p>
          <p className="text-slate-400 text-xs mt-1">View analytics</p>
        </button>
      </div>

      <SendMoneyModal open={showSendModal} onOpenChange={setShowSendModal} />
      <QrCodeModal open={showQrModal} onOpenChange={setShowQrModal} />
    </>
  )
}
