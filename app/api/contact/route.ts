import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Contact from '@/lib/models/Contact'

export async function POST(request: NextRequest) {
  try {
    await dbConnect()
    
    const contactData = await request.json()
    
    const contact = await Contact.create({
      ...contactData,
      status: 'new',
      isActive: true,
      createdBy: 'system',
      updatedBy: 'system'
    })
    
    return NextResponse.json({ success: true, contact })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to submit contact form' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    await dbConnect()
    
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '20')
    const page = parseInt(searchParams.get('page') || '1')
    
    const filter: any = { isActive: true }
    if (status && status !== 'All') {
      filter.status = status
    }
    
    const contacts = await Contact.find(filter)
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })
    
    const total = await Contact.countDocuments(filter)
    
    return NextResponse.json({
      contacts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch contacts' }, { status: 500 })
  }
}