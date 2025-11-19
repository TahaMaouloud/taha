"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { QRCodeGenerator } from "@/components/qr/qr-code-generator"
import { QRCodeScanner } from "@/components/qr/qr-code-scanner"

export default function QRCodePage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"generate" | "scan">("generate")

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
          <h1 className="text-lg font-bold text-white">QR Code</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 pt-6">
        <div className="flex gap-2 mb-6 bg-slate-800 rounded-lg p-1 border border-slate-700">
          <button
            onClick={() => setActiveTab("generate")}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition ${
              activeTab === "generate" ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            Generate
          </button>
          <button
            onClick={() => setActiveTab("scan")}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition ${
              activeTab === "scan" ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            Scan
          </button>
        </div>

        {activeTab === "generate" && <QRCodeGenerator />}
        {activeTab === "scan" && <QRCodeScanner />}
      </div>
    </main>
  )
}
