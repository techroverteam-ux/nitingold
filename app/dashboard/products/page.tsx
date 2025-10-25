'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Package, Plus, Search, Edit, Trash2, Eye } from 'lucide-react'

interface Product {
  _id: string
  sku: string
  name: string
  category: string
  price: number
  stock: number
  isActive: boolean
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      if (response.ok) {
        const data = await response.json()
        setProducts(data.products || [])
      }
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter(product =>
    product && (
      (product.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.sku || '').toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  return (
    <div className="p-3">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-lg font-semibold text-charcoal-900">Products</h1>
          <p className="text-sm text-gray-600">Manage your jewelry inventory</p>
        </div>
        <Link href="/dashboard/products/new" className="btn-primary text-sm px-3 py-2">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Link>
      </div>
        <div className="card mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-gold-500/20 focus:border-gold-500"
            />
          </div>
        </div>

        <div className="card">
          {loading ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4 animate-pulse" />
              <p className="text-gray-600">Loading products...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Product</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">SKU</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Category</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Price</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Stock</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Status</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr key={product._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-semibold">{product.name || 'N/A'}</td>
                      <td className="py-4 px-4 font-mono text-sm">{product.sku || 'N/A'}</td>
                      <td className="py-4 px-4">{product.category || 'N/A'}</td>
                      <td className="py-4 px-4 font-semibold">₹{(product.price || product.currentPrice || 0).toLocaleString()}</td>
                      <td className="py-4 px-4">{product.stock || 0}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          product.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {product.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gold-600 hover:bg-gold-50 rounded-lg">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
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
              Showing 1-10 of {filteredProducts.length} results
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