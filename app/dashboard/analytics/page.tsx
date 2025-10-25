'use client'

import { BarChart3, TrendingUp, Users, IndianRupee } from 'lucide-react'

export default function AnalyticsPage() {
  return (
    <div className="p-3">
      <div className="mb-3">
        <h1 className="text-lg font-semibold text-charcoal-900">Analytics</h1>
        <p className="text-sm text-gray-600">Business insights and reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Revenue</p>
              <p className="text-2xl font-bold text-green-600">₹12.5L</p>
              <p className="text-xs text-green-600">+12% this month</p>
            </div>
            <IndianRupee className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Orders</p>
              <p className="text-2xl font-bold text-blue-600">156</p>
              <p className="text-xs text-blue-600">+8% this month</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Growth</p>
              <p className="text-2xl font-bold text-purple-600">15%</p>
              <p className="text-xs text-purple-600">vs last month</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Customers</p>
              <p className="text-2xl font-bold text-gold-600">89</p>
              <p className="text-xs text-gold-600">+15% this month</p>
            </div>
            <Users className="w-8 h-8 text-gold-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-semibold text-lg mb-4">Sales Trend</h3>
          <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Chart placeholder</p>
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold text-lg mb-4">Top Products</h3>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span>Gold Ring #{item}</span>
                <span className="font-semibold">₹{(50000 + item * 10000).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}