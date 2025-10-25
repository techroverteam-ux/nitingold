import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Product from '@/lib/models/Product'
import { requireAuth } from '@/lib/auth/middleware'

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = requireAuth(request, ['admin', 'manager'])
    await dbConnect()
    
    const productData = await request.json()
    const product = await Product.findByIdAndUpdate(
      params.id,
      { ...productData, updatedBy: user.userId },
      { new: true }
    )
    
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    
    return NextResponse.json({ success: true, product })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update product' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = requireAuth(request, ['admin', 'manager'])
    await dbConnect()
    
    const product = await Product.findByIdAndUpdate(
      params.id,
      { isActive: false, updatedBy: user.userId },
      { new: true }
    )
    
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    
    return NextResponse.json({ success: true, product })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to delete product' }, { status: 500 })
  }
}