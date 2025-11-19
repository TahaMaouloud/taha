"use client"

import { useState, useEffect } from "react"
import { X, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface QrCodeModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function QrCodeModal({ open, onOpenChange }: QrCodeModalProps) {
  const [qrCode, setQrCode] = useState<string>("")

  useEffect(() => {
    if (open) {
      // Generate a simple QR code placeholder
      const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user") || "{}").id : "demo"
      // In production, use a QR code library like qrcode.react
      setQrCode(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${userId}`)
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-2xl max-w-md w-full border border-slate-700">
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h2 className="text-white font-bold text-lg">QR Code</h2>
          <button onClick={() => onOpenChange(false)} className="text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-white p-4 rounded-lg flex items-center justify-center">
            <img src={qrCode || "/placeholder.svg"} alt="QR Code" className="w-64 h-64" />
          </div>

          <p className="text-slate-400 text-sm text-center">Share this QR code with customers to receive payments</p>

          <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2">
            <Download className="w-4 h-4" />
            Download QR Code
          </Button>
        </div>
      </div>
    </div>
  )
}
