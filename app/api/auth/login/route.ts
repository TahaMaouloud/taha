import { type NextRequest, NextResponse } from "next/server"

// Simulated database (in production, use a real database)
const users: any[] = [
  {
    id: "1",
    name: "Demo Customer",
    email: "customer@demo.com",
    password: "password123",
    userType: "customer",
    balance: 5000,
  },
  {
    id: "2",
    name: "Demo Merchant",
    email: "merchant@demo.com",
    password: "password123",
    userType: "merchant",
    balance: 10000,
  },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    const token = Math.random().toString(36).substr(2)

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        userType: user.userType,
        balance: user.balance,
      },
      token,
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
