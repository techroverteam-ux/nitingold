import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // For demo purposes, return a default user
    // In production, this would verify JWT token from cookies
    const token = request.cookies.get('auth-token')
    
    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Demo user data - in production this would come from database
    const user = {
      id: '1',
      name: 'Demo Admin',
      email: 'admin@auroragold.com',
      role: 'admin',
      company: 'Aurora Gold',
      phone: '+91 98765 43210'
    }

    return NextResponse.json({ user })
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}