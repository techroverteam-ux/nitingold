'use client'

import { useState } from 'react'
import { Truck, Eye, Edit, Phone } from 'lucide-react'

export default function SuppliersPage() {
  const [suppliers] = useState([
    { id: 1, name: 'Gold Refinery Ltd', contact: 'John Smith', phone: '+91 98765 43210', status: 'Active' },
    { id: 2, name: 'Diamond Imports Co', contact: 'Sarah Johnson', phone: '+91 87654 32109', status: 'Active' },
    { id: 3, name: 'Silver Metals Inc', contact: 'Mike Wilson', phone: '+91 76543 21098', status: 'Inactive' }
  ])

  return (
    <div className="p-3">
      <div className="mb-3">
        <h1 className="text-lg font-semibold text-charcoal-900">Suppliers</h1>
        <p className="text-sm text-gray-600">Manage supplier relationships</p>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Company</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Contact Person</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Phone</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier) => (
                <tr key={supplier.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-semibold">{supplier.name}</td>
                  <td className="py-3 px-4">{supplier.contact}</td>
                  <td className="py-3 px-4">{supplier.phone}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      supplier.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {supplier.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gold-600 hover:bg-gold-50 rounded">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded">
                        <Phone className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="flex items-center justify-between mt-4 px-4 py-2 border-t">
          <div className="text-sm text-gray-500">
            Showing 1-10 of {suppliers.length} results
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