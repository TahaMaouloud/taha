"use client"

import { useState, useRef } from "react"
import { Download, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

export function QRCodeGenerator() {
  const [amount, setAmount] = useState("0.00")
  const [qrCode, setQrCode] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Simple QR code generation using a library-free approach with canvas
  const generateQRCode = async () => {
    const paymentData = {
      wallet: "wafr_wallet_001",
      amount: Number.parseFloat(amount),
      timestamp: new Date().toISOString(),
    }

    const dataString = JSON.stringify(paymentData)

    // Using a simple QR code generation approach
    // In production, you'd use a library like qrcode.js
    try {
      const response = await fetch(
        `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(dataString)}`,
      )
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      setQrCode(url)
    } catch (error) {
      console.error("Failed to generate QR code:", error)
    }
  }

  const handleCopyData = () => {
    const paymentData = {
      wallet: "wafr_wallet_001",
      amount: Number.parseFloat(amount),
      timestamp: new Date().toISOString(),
    }
    navigator.clipboard.writeText(JSON.stringify(paymentData))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    if (qrCode) {
      const link = document.createElement("a")
      link.href = qrCode
      link.download = `wafr-qr-${Date.now()}.png`
      link.click()
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
        <label className="block text-sm font-medium text-slate-300 mb-3">Amount (USD)</label>
        <div className="relative">
          <span className="absolute left-4 top-3 text-white font-semibold">$</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0"
            className="w-full pl-8 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition text-lg"
          />
        </div>
      </div>

      <Button
        onClick={generateQRCode}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-lg transition"
      >
        Generate QR Code
      </Button>

      {qrCode && (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 space-y-4">
          <div className="bg-white p-4 rounded-lg flex items-center justify-center">
            <img src={qrCode || "/placeholder.svg"} alt="Payment QR Code" className="w-64 h-64" />
          </div>

          <div className="space-y-2">
            <p className="text-sm text-slate-400">
              Amount: <span className="text-white font-semibold">${amount}</span>
            </p>
            <p className="text-xs text-slate-500">Share this QR code to receive payment</p>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleCopyData}
              variant="outline"
              className="flex-1 gap-2 border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 bg-transparent"
            >
              <Copy className="w-4 h-4" />
              Copy Data
            </Button>
            <Button onClick={handleDownload} className="flex-1 gap-2 bg-emerald-500 hover:bg-emerald-600 text-white">
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>

          {copied && (
            <div className="text-xs bg-emerald-500/20 text-emerald-400 rounded px-3 py-2 text-center">
              Payment data copied to clipboard
            </div>
          )}
        </div>
      )}
    </div>
  )
}
