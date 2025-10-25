'use client'

import { useState } from 'react'
import { Factory, Gem, Shield, Clock, Users, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'

export default function ManufacturingPage() {
  const [activeTab, setActiveTab] = useState('production')

  const productionOrders = [
    { id: 'PO-001', item: '22K Gold Necklace', quantity: 50, status: 'in-progress', progress: 75, dueDate: '2024-01-20' },
    { id: 'PO-002', item: 'Diamond Ring Set', quantity: 25, status: 'quality-check', progress: 90, dueDate: '2024-01-18' },
    { id: 'PO-003', item: 'Silver Bracelet', quantity: 100, status: 'completed', progress: 100, dueDate: '2024-01-15' },
    { id: 'PO-004', item: 'Gold Earrings', quantity: 75, status: 'pending', progress: 0, dueDate: '2024-01-25' }
  ]

  const rawMaterials = [
    { name: 'Gold 24K', stock: 2.5, unit: 'kg', minStock: 1.0, status: 'good' },
    { name: 'Silver 925', stock: 5.2, unit: 'kg', minStock: 2.0, status: 'good' },
    { name: 'Diamonds (1ct)', stock: 15, unit: 'pcs', minStock: 20, status: 'low' },
    { name: 'Platinum', stock: 0.8, unit: 'kg', minStock: 0.5, status: 'good' },
    { name: 'Pearls', stock: 200, unit: 'pcs', minStock: 100, status: 'good' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700'
      case 'in-progress': return 'bg-blue-100 text-blue-700'
      case 'quality-check': return 'bg-yellow-100 text-yellow-700'
      case 'pending': return 'bg-gray-100 text-gray-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getStockStatus = (current: number, min: number) => {
    if (current <= min) return { color: 'text-red-600', status: 'Low Stock' }
    if (current <= min * 1.5) return { color: 'text-yellow-600', status: 'Medium' }
    return { color: 'text-green-600', status: 'Good' }
  }

  return (
    <div className="p-4">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-charcoal-900">Manufacturing Center</h1>
        <p className="text-gray-600">Gold Jewelry Production & Quality Management</p>
      </div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Orders</p>
                <p className="text-3xl font-bold text-charcoal-900">24</p>
                <p className="text-sm text-blue-600">+3 from yesterday</p>
              </div>
              <Factory className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">In Production</p>
                <p className="text-3xl font-bold text-purple-600">18</p>
                <p className="text-sm text-purple-600">75% capacity</p>
              </div>
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Quality Pass Rate</p>
                <p className="text-3xl font-bold text-green-600">98.5%</p>
                <p className="text-sm text-green-600">+0.3% this month</p>
              </div>
              <Shield className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Workers Active</p>
                <p className="text-3xl font-bold text-gold-600">45</p>
                <p className="text-sm text-gold-600">3 shifts running</p>
              </div>
              <Users className="w-8 h-8 text-gold-600" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card mb-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-2xl mb-6">
            {[
              { id: 'production', label: 'Production Orders', icon: Factory },
              { id: 'materials', label: 'Raw Materials', icon: Gem },
              { id: 'quality', label: 'Quality Control', icon: Shield }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-gold-600 shadow-sm'
                    : 'text-gray-600 hover:text-gold-600'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Production Orders Tab */}
          {activeTab === 'production' && (
            <div>
              <h3 className="font-semibold text-xl mb-6">Production Orders</h3>
              <div className="space-y-4">
                {productionOrders.map((order) => (
                  <div key={order.id} className="p-6 bg-gray-50 rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-lg">{order.item}</h4>
                        <p className="text-gray-600">Order ID: {order.id} • Quantity: {order.quantity} pcs</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                          {order.status.replace('-', ' ').toUpperCase()}
                        </span>
                        <p className="text-sm text-gray-600 mt-1">Due: {order.dueDate}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{order.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gold-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${order.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <button className="btn-outline">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Raw Materials Tab */}
          {activeTab === 'materials' && (
            <div>
              <h3 className="font-semibold text-xl mb-6">Raw Materials Inventory</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-4 px-4 font-semibold">Material</th>
                      <th className="text-left py-4 px-4 font-semibold">Current Stock</th>
                      <th className="text-left py-4 px-4 font-semibold">Min Stock</th>
                      <th className="text-left py-4 px-4 font-semibold">Status</th>
                      <th className="text-left py-4 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rawMaterials.map((material, index) => {
                      const stockStatus = getStockStatus(material.stock, material.minStock)
                      return (
                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4 font-semibold">{material.name}</td>
                          <td className="py-4 px-4">{material.stock} {material.unit}</td>
                          <td className="py-4 px-4">{material.minStock} {material.unit}</td>
                          <td className="py-4 px-4">
                            <span className={`font-semibold ${stockStatus.color}`}>
                              {stockStatus.status}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <button className="btn-outline text-sm">Reorder</button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Quality Control Tab */}
          {activeTab === 'quality' && (
            <div>
              <h3 className="font-semibold text-xl mb-6">Quality Control Dashboard</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-lg mb-4">Today's Quality Checks</h4>
                  <div className="space-y-4">
                    {[
                      { item: '22K Gold Necklace', batch: 'B001', status: 'passed', inspector: 'John Doe' },
                      { item: 'Diamond Ring', batch: 'B002', status: 'failed', inspector: 'Jane Smith' },
                      { item: 'Silver Bracelet', batch: 'B003', status: 'passed', inspector: 'Mike Johnson' },
                      { item: 'Gold Earrings', batch: 'B004', status: 'pending', inspector: 'Sarah Wilson' }
                    ].map((check, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div>
                          <p className="font-semibold">{check.item}</p>
                          <p className="text-sm text-gray-600">Batch: {check.batch} • Inspector: {check.inspector}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {check.status === 'passed' && <CheckCircle className="w-5 h-5 text-green-600" />}
                          {check.status === 'failed' && <AlertCircle className="w-5 h-5 text-red-600" />}
                          {check.status === 'pending' && <Clock className="w-5 h-5 text-yellow-600" />}
                          <span className={`font-semibold capitalize ${
                            check.status === 'passed' ? 'text-green-600' :
                            check.status === 'failed' ? 'text-red-600' : 'text-yellow-600'
                          }`}>
                            {check.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg mb-4">Quality Metrics</h4>
                  <div className="space-y-6">
                    <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Pass Rate</span>
                        <span className="text-2xl font-bold text-green-600">98.5%</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '98.5%' }}></div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Rework Rate</span>
                        <span className="text-2xl font-bold text-yellow-600">1.2%</span>
                      </div>
                      <div className="w-full bg-yellow-200 rounded-full h-2">
                        <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '1.2%' }}></div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-red-50 rounded-xl border border-red-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Rejection Rate</span>
                        <span className="text-2xl font-bold text-red-600">0.3%</span>
                      </div>
                      <div className="w-full bg-red-200 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full" style={{ width: '0.3%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
    </div>
  )
}