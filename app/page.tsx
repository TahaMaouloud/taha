"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { SignupForm } from "@/components/auth/signup-form"
import { Wallet } from "lucide-react"

export default function Home() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-emerald-500 p-3 rounded-lg">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">WafR</h1>
          </div>
          <p className="text-slate-400 text-sm sm:text-base">Digital payments for everyone</p>
        </div>

        <div className="bg-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 border border-slate-700">
          {isLogin ? (
            <>
              <LoginForm />
              <div className="mt-6 text-center">
                <p className="text-slate-400 text-sm">
                  Don't have an account?{" "}
                  <button
                    onClick={() => setIsLogin(false)}
                    className="text-emerald-500 hover:text-emerald-400 font-semibold transition active:scale-95"
                  >
                    Sign up
                  </button>
                </p>
              </div>
            </>
          ) : (
            <>
              <SignupForm />
              <div className="mt-6 text-center">
                <p className="text-slate-400 text-sm">
                  Already have an account?{" "}
                  <button
                    onClick={() => setIsLogin(true)}
                    className="text-emerald-500 hover:text-emerald-400 font-semibold transition active:scale-95"
                  >
                    Log in
                  </button>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
