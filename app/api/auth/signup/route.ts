import { type NextRequest, NextResponse } from "next/server"

// Simulated database
const users: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, userType } = await request.json()

    // Validation
    if (!name || !email || !password || !userType) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if user exists
    if (users.some((u) => u.email === email)) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 })
    }

    // Create user
    const user = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password, // In production, hash this!
      userType,
      balance: 0,
      createdAt: new Date(),
    }

    users.push(user)

    // Generate token (simplified)
    const token = Math.random().toString(36).substr(2)

    return NextResponse.json(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          userType: user.userType,
          balance: user.balance,
        },
        token,
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
