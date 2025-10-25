import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Order from '@/lib/models/Order'
import Cart from '@/lib/models/Cart'
import { getAuthUser } from '@/lib/auth/middleware'

export async function POST(request: NextRequest) {
  try {
    const user = getAuthUser(request)
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    await dbConnect()
    const { shippingAddress, paymentMethod } = await request.json()

    const cart = await Cart.findOne({ userId: user.userId })
    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
    }

    const orderId = `ORD-${Date.now()}`
    const subtotal = cart.total
    const tax = subtotal * 0.03
    const shipping = subtotal > 50000 ? 0 : 2000
    const total = subtotal + tax + shipping

    const order = await Order.create({
      orderId,
      userId: user.userId,
      items: cart.items,
      subtotal,
      tax,
      shipping,
      total,
      shippingAddress,
      status: 'pending',
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      createdBy: user.userId,
      updatedBy: user.userId,
      isActive: true
    })

    // Clear cart
    await Cart.findOneAndDelete({ userId: user.userId })

    return NextResponse.json({ success: true, order })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = getAuthUser(request)
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    await dbConnect()
    const orders = await Order.find({ userId: user.userId }).sort({ createdAt: -1 })
    
    return NextResponse.json({ orders })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}