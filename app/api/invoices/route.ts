import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Invoice from '@/lib/models/Invoice'
import { requireAuth } from '@/lib/auth/middleware'

export async function GET(request: NextRequest) {
  try {
    const user = requireAuth(request, ['admin', 'manager', 'sales'])
    await dbConnect()
    
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '20')
    const page = parseInt(searchParams.get('page') || '1')
    
    const filter: any = {}
    if (status && status !== 'All') {
      filter.status = status
    }
    
    const invoices = await Invoice.find(filter)
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })
    
    const total = await Invoice.countDocuments(filter)
    
    return NextResponse.json({
      invoices,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch invoices' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = requireAuth(request, ['admin', 'manager', 'sales'])
    await dbConnect()
    
    const invoiceData = await request.json()
    
    // Generate invoice number
    const count = await Invoice.countDocuments()
    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(count + 1).padStart(3, '0')}`
    
    const invoice = await Invoice.create({
      ...invoiceData,
      invoiceNumber,
      createdBy: user.userId,
      updatedBy: user.userId,
      isActive: true
    })
    
    return NextResponse.json({ success: true, invoice })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to create invoice' }, { status: 500 })
  }
}