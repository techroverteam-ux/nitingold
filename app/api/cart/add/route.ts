import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Cart from '@/lib/models/Cart'
import Product from '@/lib/models/Product'
import { getAuthUser } from '@/lib/auth/middleware'

export async function POST(request: NextRequest) {
  try {
    const user = getAuthUser(request)
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    await dbConnect()
    const { productId, quantity = 1 } = await request.json()

    // Get product details
    const product = await Product.findById(productId)
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    // Check stock
    if (product.stock < quantity) {
      return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 })
    }

    // Find or create cart
    let cart = await Cart.findOne({ userId: user.userId })
    if (!cart) {
      cart = new Cart({ userId: user.userId, items: [] })
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      (item: any) => item.productId.toString() === productId
    )

    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity
    } else {
      // Add new item
      cart.items.push({
        productId,
        name: product.name,
        price: product.price,
        quantity,
        sku: product.sku
      })
    }

    // Calculate total
    cart.total = cart.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0)

    await cart.save()

    return NextResponse.json({ success: true, cart })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add to cart' }, { status: 500 })
  }
}