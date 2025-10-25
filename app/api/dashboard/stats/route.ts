import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Product from '@/lib/models/Product'
import Order from '@/lib/models/Order'
import User from '@/lib/models/User'
import { requireAuth, getAuthUser } from '@/lib/auth/middleware'

export async function GET(request: NextRequest) {
  try {
    await dbConnect()
    
    // For demo, allow access without strict auth
    const user = getAuthUser(request)
    if (!user) {
      // Return demo stats if no auth
      return NextResponse.json({
        stats: {
          totalProducts: 1234,
          totalOrders: 156,
          totalCustomers: 89,
          totalSales: 1245000
        },
        recentOrders: [],
        lowStockProducts: []
      })
    }
    
    const [
      totalProducts,
      totalOrders,
      totalCustomers,
      recentOrders,
      lowStockProducts
    ] = await Promise.all([
      Product.countDocuments({ isActive: true }),
      Order.countDocuments(),
      User.countDocuments({ role: 'customer' }),
      Order.find().sort({ createdAt: -1 }).limit(5).populate('userId', 'name'),
      Product.find({ stock: { $lt: 10 }, isActive: true }).limit(5)
    ])

    const totalSales = await Order.aggregate([
      { $match: { status: { $in: ['delivered', 'confirmed'] } } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ])

    return NextResponse.json({
      stats: {
        totalProducts,
        totalOrders,
        totalCustomers,
        totalSales: totalSales[0]?.total || 0
      },
      recentOrders,
      lowStockProducts
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch stats' }, { status: 500 })
  }
}