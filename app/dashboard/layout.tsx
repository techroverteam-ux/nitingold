'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Package, LogOut, Menu, TrendingUp, Warehouse, ShoppingBag, 
  Users, Truck, BarChart3, UserCog, Settings, FileText, 
  Store, Heart, Factory, Gem, Shield, ShoppingCart, ChevronDown, IndianRupee
} from 'lucide-react'
import { roleMenus } from '@/lib/auth/roles'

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

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [user, setUser] = useState<User | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        setUser({ name: 'Demo User', email: 'demo@auroragold.com', role: 'admin' })
      }
    } catch (error) {
      setUser({ name: 'Demo User', email: 'demo@auroragold.com', role: 'admin' })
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
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`bg-white shadow-lg transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'} flex flex-col border-r h-screen`}>
        <div className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Package className="w-6 h-6 text-white" />
            </div>
            {sidebarOpen && (
              <div className="min-w-0">
                <h1 className="font-display text-lg font-bold text-gradient truncate">Aurora Gold</h1>
                <p className="text-xs text-gray-600">ERP System</p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-2">
            {userMenus.map((item, index) => {
              const IconComponent = iconMap[item.icon as keyof typeof iconMap]
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={index}
                  href={item.href}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive 
                      ? 'bg-gold-100 text-gold-700 shadow-sm border border-gold-200' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gold-600 hover:shadow-sm'
                  }`}
                >
                  <IconComponent className={`w-5 h-5 flex-shrink-0 ${
                    isActive ? 'text-gold-600' : 'group-hover:text-gold-500'
                  }`} />
                  {sidebarOpen && (
                    <span className="text-sm font-medium truncate">{item.name}</span>
                  )}
                </Link>
              )
            })}
          </div>
        </nav>


      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="px-4 py-3 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="flex items-center space-x-4">
              {user && (
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center space-x-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                      <span className="text-xs font-bold text-gray-700">
                        {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{user.name}</p>
                      <p className={`text-xs px-2 py-0.5 rounded-full inline-block font-medium capitalize ${getRoleColor(user.role)}`}>
                        {user.role}
                      </p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </button>
                  
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50">
                      <div className="py-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors text-sm"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-gray-50">
          <div className="h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}