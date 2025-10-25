'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ShoppingBag, Package, Users, TrendingUp, AlertTriangle, 
  Plus, LogOut, Menu, Warehouse, Truck, BarChart3, UserCog, Settings,
  FileText, Store, Heart, Factory, Gem, Shield, ShoppingCart, IndianRupee
} from 'lucide-react'
import { roleMenus } from '@/lib/auth/roles'

interface DashboardStats {
  totalProducts: number
  totalOrders: number
  totalCustomers: number
  totalSales: number
}

interface User {
  name: string
  email: string
  role: string
}

const iconMap = {
  TrendingUp, Package, Warehouse, ShoppingBag, Users, Truck, BarChart3, 
  UserCog, Settings, FileText, Store, Heart, Factory, Gem, Shield, 
  ShoppingCart, IndianRupee
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalSales: 0
  })
  const [user, setUser] = useState<User | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUserData()
    fetchDashboardStats()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        // For demo, set default user if API fails
        setUser({ name: 'Demo User', email: 'demo@auroragold.com', role: 'admin' })
      }
    } catch (error) {
      // For demo, set default user if API fails
      setUser({ name: 'Demo User', email: 'demo@auroragold.com', role: 'admin' })
    } finally {
      setLoading(false)
    }
  }

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats')
      if (response.ok) {
        const data = await response.json()
        setStats(data.stats)
      } else {
        // Fallback to demo data
        setStats({
          totalProducts: 1234,
          totalOrders: 156,
          totalCustomers: 89,
          totalSales: 1245000
        })
      }
    } catch (error) {
      // Fallback to demo data
      setStats({
        totalProducts: 1234,
        totalOrders: 156,
        totalCustomers: 89,
        totalSales: 1245000
      })
    }
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      window.location.href = '/auth/login'
    } catch (error) {
      window.location.href = '/auth/login'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-3xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Package className="w-8 h-8 text-white" />
          </div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  const userMenus = user ? roleMenus[user.role as keyof typeof roleMenus] || [] : []

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-700'
      case 'manager': return 'bg-blue-100 text-blue-700'
      case 'manufacturer': return 'bg-purple-100 text-purple-700'
      case 'wholesaler': return 'bg-green-100 text-green-700'
      case 'sales': return 'bg-orange-100 text-orange-700'
      case 'supplier': return 'bg-indigo-100 text-indigo-700'
      case 'customer': return 'bg-pink-100 text-pink-700'
      default: return 'bg-gold-100 text-gold-700'
    }
  }

  return (
    <div className="p-4">
      <div className="mb-3">
        <h1 className="text-lg font-semibold text-charcoal-900">Dashboard</h1>
        <p className="text-sm text-gray-600">Welcome back, {user?.name}</p>
      </div>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            <div className="bg-white border rounded p-3 hover:shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Total Sales</p>
                  <p className="text-lg font-semibold text-gray-900">₹{stats.totalSales.toLocaleString()}</p>
                  <p className="text-xs text-green-600">+12%</p>
                </div>
                <IndianRupee className="w-4 h-4 text-green-600" />
              </div>
            </div>

            <div className="bg-white border rounded p-3 hover:shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Orders</p>
                  <p className="text-lg font-semibold text-gray-900">{stats.totalOrders}</p>
                  <p className="text-xs text-blue-600">+8%</p>
                </div>
                <ShoppingBag className="w-4 h-4 text-blue-600" />
              </div>
            </div>

            <div className="bg-white border rounded p-3 hover:shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Products</p>
                  <p className="text-lg font-semibold text-gray-900">{stats.totalProducts}</p>
                  <p className="text-xs text-purple-600">+5%</p>
                </div>
                <Package className="w-4 h-4 text-purple-600" />
              </div>
            </div>

            <div className="bg-white border rounded p-3 hover:shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Customers</p>
                  <p className="text-lg font-semibold text-gray-900">{stats.totalCustomers}</p>
                  <p className="text-xs text-gold-600">+15%</p>
                </div>
                <Users className="w-4 h-4 text-gold-600" />
              </div>
            </div>
          </div>

          {/* Role-specific Content */}
          {user?.role === 'manufacturer' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
              <div className="bg-white border rounded p-3">
                <h3 className="font-medium text-sm mb-2 flex items-center">
                  <Factory className="w-4 h-4 mr-2 text-purple-500" />
                  Production Status
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Active Orders</span>
                    <span className="font-medium">24</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>In Production</span>
                    <span className="font-medium text-blue-600">18</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Quality Check</span>
                    <span className="font-medium text-yellow-600">6</span>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <h3 className="font-semibold text-xl mb-4 flex items-center">
                  <Gem className="w-5 h-5 mr-2 text-blue-500" />
                  Raw Materials
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Gold (24K)</span>
                    <span className="font-bold">2.5 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Silver</span>
                    <span className="font-bold">5.2 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Diamonds</span>
                    <span className="font-bold text-red-600">Low Stock</span>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <h3 className="font-semibold text-xl mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-green-500" />
                  Quality Metrics
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Pass Rate</span>
                    <span className="font-bold text-green-600">98.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rework Rate</span>
                    <span className="font-bold">1.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rejection Rate</span>
                    <span className="font-bold text-red-600">0.3%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {user?.role === 'wholesaler' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
              <div className="card">
                <h3 className="font-semibold text-xl mb-4 flex items-center">
                  <ShoppingCart className="w-5 h-5 mr-2 text-green-500" />
                  Bulk Orders
                </h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((order) => (
                    <div key={order} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                      <div>
                        <p className="font-medium">Bulk Order #{1000 + order}</p>
                        <p className="text-sm text-gray-600">Retailer {order}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">₹{(500000 + order * 100000).toLocaleString()}</p>
                        <p className="text-sm text-blue-600">Processing</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="card">
                <h3 className="font-semibold text-xl mb-4 flex items-center">
                  <Store className="w-5 h-5 mr-2 text-blue-500" />
                  Top Retailers
                </h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((retailer) => (
                    <div key={retailer} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                      <div>
                        <p className="font-medium">Retailer {retailer}</p>
                        <p className="text-sm text-gray-600">Active since 2023</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">₹{(2000000 + retailer * 500000).toLocaleString()}</p>
                        <p className="text-sm text-green-600">Total Orders</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Common Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Recent Orders */}
            <div className="bg-white border rounded p-3">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm text-gray-900">Recent Orders</h3>
                <Link href="/dashboard/orders" className="text-xs text-blue-600 hover:underline">
                  View All
                </Link>
              </div>
              
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((order) => (
                  <div key={order} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                    <div className="flex items-center space-x-2">
                      <ShoppingBag className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium">ORD-{1000 + order}</p>
                        <p className="text-xs text-gray-500">Customer {order}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">₹{(25000 + order * 5000).toLocaleString()}</p>
                      <p className="text-xs text-green-600">Completed</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Low Stock Alerts */}
            <div className="bg-white border rounded p-3">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm text-gray-900 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2 text-red-500" />
                  Low Stock Alerts
                </h3>
                <Link href="/dashboard/inventory" className="text-xs text-blue-600 hover:underline">
                  Manage
                </Link>
              </div>
              
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="flex items-center justify-between p-2 hover:bg-red-50 rounded">
                    <div className="flex items-center space-x-2">
                      <Package className="w-4 h-4 text-red-500" />
                      <div>
                        <p className="text-sm font-medium">Gold Ring 22K</p>
                        <p className="text-xs text-gray-500">GR-{1000 + item}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-red-600">{5 + item} pcs</p>
                      <p className="text-xs text-gray-500">Low</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
    </div>
  )
}