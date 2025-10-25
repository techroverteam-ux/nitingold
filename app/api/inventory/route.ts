import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Product from '@/lib/models/Product'
import { requireAuth } from '@/lib/auth/middleware'

export async function GET(request: NextRequest) {
  try {
    await dbConnect()
    
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const status = searchParams.get('status')
    
    const filter: any = {}
    if (category && category !== 'All') {
      filter.category = category
    }
    
    const products = await Product.find(filter).sort({ updatedAt: -1 })
    
    // Add stock status based on current stock vs minimum stock
    const inventory = products.map(product => ({
      ...product.toObject(),
      status: product.stock === 0 ? 'out-of-stock' : 
              product.stock <= (product.minStock || 5) ? 'low-stock' : 'in-stock'
    }))
    
    return NextResponse.json({ inventory })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch inventory' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const user = requireAuth(request, ['admin', 'manager', 'manufacturer'])
    await dbConnect()
    
    const { productId, stock } = await request.json()
    
    const product = await Product.findByIdAndUpdate(
      productId,
      { stock, updatedAt: new Date() },
      { new: true }
    )
    
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    
    return NextResponse.json({ success: true, product })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update stock' }, { status: 500 })
  }
}