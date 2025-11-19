"use client"

import { useState, useRef } from "react"
import { Camera, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function QRCodeScanner() {
  const [isScanning, setIsScanning] = useState(false)
  const [scannedData, setScannedData] = useState<any>(null)
  const [error, setError] = useState("")
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const startScanning = async () => {
    try {
      setError("")
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsScanning(true)
        scanQRCode()
      }
    } catch (err) {
      setError("Unable to access camera. Please check permissions.")
    }
  }

  const scanQRCode = () => {
    if (!videoRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    const video = videoRef.current

    const scan = () => {
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        ctx?.drawImage(video, 0, 0)

        // In production, use a QR code library like jsQR
        // For now, we'll simulate scanning
        const simulatedData = {
          wallet: "wafr_wallet_001",
          amount: 50.0,
          timestamp: new Date().toISOString(),
        }

        // Simulate successful scan after 2 seconds
        setTimeout(() => {
          setScannedData(simulatedData)
          stopScanning()
        }, 2000)
      }

      if (isScanning) {
        requestAnimationFrame(scan)
      }
    }

    scan()
  }

  const stopScanning = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
      tracks.forEach((track) => track.stop())
    }
    setIsScanning(false)
  }

  const handleConfirmPayment = () => {
    // Handle payment confirmation
    console.log("Payment confirmed:", scannedData)
    setScannedData(null)
  }

  return (
    <div className="space-y-6">
      {!isScanning && !scannedData && (
        <Button
          onClick={startScanning}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-lg transition gap-2"
        >
          <Camera className="w-5 h-5" />
          Start Scanning
        </Button>
      )}

      {isScanning && (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 space-y-4">
          <div className="relative bg-black rounded-lg overflow-hidden aspect-square">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            <canvas ref={canvasRef} className="hidden" />

            <div className="absolute inset-0 border-2 border-emerald-500 rounded-lg pointer-events-none">
              <div className="absolute inset-4 border border-emerald-500/30 rounded-lg" />
            </div>

            <button
              onClick={stopScanning}
              className="absolute top-4 right-4 p-2 bg-red-500 hover:bg-red-600 rounded-lg text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-center text-slate-400 text-sm">Scanning for QR code...</p>
        </div>
      )}

      {scannedData && (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 space-y-4">
          <h3 className="text-white font-semibold">Payment Details</h3>

          <div className="space-y-3 bg-slate-700/50 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Amount</span>
              <span className="text-white font-semibold">${scannedData.amount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Wallet ID</span>
              <span className="text-white font-mono text-xs">{scannedData.wallet}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Time</span>
              <span className="text-white text-xs">{new Date(scannedData.timestamp).toLocaleTimeString()}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={() => setScannedData(null)}
              variant="outline"
              className="flex-1 border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
            >
              Cancel
            </Button>
            <Button onClick={handleConfirmPayment} className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white">
              Confirm Payment
            </Button>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400 text-sm">{error}</div>
      )}
    </div>
  )
}
