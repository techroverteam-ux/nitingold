import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Cart from '@/lib/models/Cart'
import { getAuthUser } from '@/lib/auth/middleware'

export async function GET(request: NextRequest) {
  try {
    const user = getAuthUser(request)
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    await dbConnect()
    const cart = await Cart.findOne({ userId: user.userId }) || { items: [], total: 0 }
    
    return NextResponse.json({ cart })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch cart' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = getAuthUser(request)
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    await dbConnect()
    const { productId, name, price, quantity, image, sku } = await request.json()

    let cart = await Cart.findOne({ userId: user.userId })
    
    if (!cart) {
      cart = new Cart({ userId: user.userId, items: [] })
    }

    const existingItem = cart.items.find(item => item.productId === productId)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.items.push({ productId, name, price, quantity, image, sku })
    }

    await cart.save()
    
    return NextResponse.json({ success: true, cart })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add to cart' }, { status: 500 })
  }
}