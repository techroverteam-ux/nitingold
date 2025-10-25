import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password, phone, company, role } = body

    // Basic validation
    if (!name || !email || !password) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ message: 'Password must be at least 6 characters' }, { status: 400 })
    }

    // In production, you would:
    // 1. Check if user already exists
    // 2. Hash the password
    // 3. Save to database
    // 4. Send verification email

    // For demo, simulate successful registration
    console.log('New user registration:', { name, email, role, company })

    return NextResponse.json({ 
      message: 'Registration successful',
      user: { name, email, role }
    })
  } catch (error) {
    return NextResponse.json({ message: 'Registration failed' }, { status: 500 })
  }
}