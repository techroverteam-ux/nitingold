'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Package, Search, Filter, Plus, Edit, Trash2, AlertTriangle, 
  TrendingUp, TrendingDown, Eye, Download, RefreshCw
} from 'lucide-react'

interface InventoryItem {
  id: string
  sku: string
  name: string
  category: string
  stock: number
  minStock: number
  price: number
  status: 'in-stock' | 'low-stock' | 'out-of-stock'
  lastUpdated: string
}

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInventory()
  }, [])

  const fetchInventory = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/inventory?category=${filterCategory}&status=${filterStatus}`)
      if (response.ok) {
        const data = await response.json()
        setInventory(data.inventory || [])
      } else {
        // Fallback to mock data
        const mockData: InventoryItem[] = [
          {
            id: '1',
            sku: 'GN-001',
            name: '22K Royal Gold Necklace',
            category: 'Necklaces',
            stock: 15,
            minStock: 5,
            price: 85000,
            status: 'in-stock',
            lastUpdated: '2024-01-15'
          },
          {
            id: '2',
            sku: 'DR-002',
            name: 'Platinum Diamond Ring',
            category: 'Rings',
            stock: 3,
            minStock: 5,
            price: 125000,
            status: 'low-stock',
            lastUpdated: '2024-01-14'
          },
          {
            id: '3',
            sku: 'GE-003',
            name: 'Gold Pearl Earrings',
            category: 'Earrings',
            stock: 0,
            minStock: 10,
            price: 45000,
            status: 'out-of-stock',
            lastUpdated: '2024-01-13'
          },
          {
            id: '4',
            sku: 'GB-004',
            name: 'Designer Gold Bracelet',
            category: 'Bracelets',
            stock: 25,
            minStock: 8,
            price: 65000,
            status: 'in-stock',
            lastUpdated: '2024-01-15'
          }
        ]
        setInventory(mockData)
      }
    } catch (error) {
      console.error('Failed to fetch inventory:', error)
      // Fallback to mock data
      const mockData: InventoryItem[] = [
        {
          id: '1',
          sku: 'GN-001',
          name: '22K Royal Gold Necklace',
          category: 'Necklaces',
          stock: 15,
          minStock: 5,
          price: 85000,
          status: 'in-stock',
          lastUpdated: '2024-01-15'
        },
        {
          id: '2',
          sku: 'DR-002',
          name: 'Platinum Diamond Ring',
          category: 'Rings',
          stock: 3,
          minStock: 5,
          price: 125000,
          status: 'low-stock',
          lastUpdated: '2024-01-14'
        },
        {
          id: '3',
          sku: 'GE-003',
          name: 'Gold Pearl Earrings',
          category: 'Earrings',
          stock: 0,
          minStock: 10,
          price: 45000,
          status: 'out-of-stock',
          lastUpdated: '2024-01-13'
        },
        {
          id: '4',
          sku: 'GB-004',
          name: 'Designer Gold Bracelet',
          category: 'Bracelets',
          stock: 25,
          minStock: 8,
          price: 65000,
          status: 'in-stock',
          lastUpdated: '2024-01-15'
        }
      ]
      setInventory(mockData)
    } finally {
      setLoading(false)
    }
  }

  const updateStock = async (id: string, newStock: number) => {
    try {
      const response = await fetch('/api/inventory', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id, stock: newStock })
      })
      
      if (response.ok) {
        setInventory(prev => prev.map(item => {
          if (item.id === id) {
            const status = newStock === 0 ? 'out-of-stock' : 
                         newStock <= item.minStock ? 'low-stock' : 'in-stock'
            return { ...item, stock: newStock, status }
          }
          return item
        }))
      } else {
        alert('Failed to update stock. Please try again.')
      }
    } catch (error) {
      alert('Failed to update stock. Please try again.')
    }
  }

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory
    const matchesStatus = filterStatus === 'All' || item.status === filterStatus
    
    return matchesSearch && matchesCategory && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-stock': return 'text-green-600 bg-green-100'
      case 'low-stock': return 'text-yellow-600 bg-yellow-100'
      case 'out-of-stock': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-stock': return <TrendingUp className="w-4 h-4" />
      case 'low-stock': return <AlertTriangle className="w-4 h-4" />
      case 'out-of-stock': return <TrendingDown className="w-4 h-4" />
      default: return <Package className="w-4 h-4" />
    }
  }

  return (
    <div className="p-3">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-lg font-semibold text-charcoal-900">Inventory Management</h1>
          <p className="text-sm text-gray-600">Track and manage your jewelry inventory</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button 
            onClick={fetchInventory}
            className="btn-outline flex items-center space-x-2 text-sm px-3 py-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
          <button className="btn-outline flex items-center space-x-2 text-sm px-3 py-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <Link href="/dashboard/inventory/add" className="btn-primary text-sm px-3 py-2">
            <Plus className="w-4 h-4 mr-2" />
            Add Stock
          </Link>
        </div>
      </div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Items</p>
                <p className="text-3xl font-bold text-charcoal-900">{inventory.length}</p>
              </div>
              <Package className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">In Stock</p>
                <p className="text-3xl font-bold text-green-600">
                  {inventory.filter(i => i.status === 'in-stock').length}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Low Stock</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {inventory.filter(i => i.status === 'low-stock').length}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Out of Stock</p>
                <p className="text-3xl font-bold text-red-600">
                  {inventory.filter(i => i.status === 'out-of-stock').length}
                </p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name or SKU..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-gold-500/20 focus:border-gold-500"
                />
              </div>
            </div>
            
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-gold-500/20 focus:border-gold-500"
            >
              <option value="All">All Categories</option>
              <option value="Necklaces">Necklaces</option>
              <option value="Rings">Rings</option>
              <option value="Earrings">Earrings</option>
              <option value="Bracelets">Bracelets</option>
            </select>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-gold-500/20 focus:border-gold-500"
            >
              <option value="All">All Status</option>
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="card">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-3xl flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Package className="w-8 h-8 text-white" />
              </div>
              <p className="text-gray-600">Loading inventory...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Product</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">SKU</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Category</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Stock</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Min Stock</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Price</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Status</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInventory.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-4">
                        <div className="font-semibold text-charcoal-900">{item.name}</div>
                        <div className="text-sm text-gray-600">Updated: {item.lastUpdated}</div>
                      </td>
                      <td className="py-4 px-4 font-mono text-sm">{item.sku}</td>
                      <td className="py-4 px-4">{item.category}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            value={item.stock}
                            onChange={(e) => updateStock(item.id, parseInt(e.target.value) || 0)}
                            className="w-20 px-2 py-1 border border-gray-200 rounded-lg text-center"
                            min="0"
                          />
                          <span className="text-sm text-gray-600">pcs</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600">{item.minStock}</td>
                      <td className="py-4 px-4 font-semibold">₹{(item.price || item.currentPrice || 0).toLocaleString()}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(item.status)}`}>
                          {getStatusIcon(item.status)}
                          <span className="capitalize">{item.status.replace('-', ' ')}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gold-600 hover:bg-gold-50 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 px-4 py-2 border-t">
            <div className="text-sm text-gray-500">
              Showing 1-10 of {filteredInventory.length} results
            </div>
            <div className="flex items-center space-x-1">
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">Previous</button>
              <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded">1</button>
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">2</button>
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">3</button>
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">Next</button>
            </div>
          </div>
        </div>
    </div>
  )
}