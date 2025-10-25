'use client'

import { useState, useEffect } from 'react'
import { UserCog, Eye, Edit, Shield } from 'lucide-react'

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users')
      if (response.ok) {
        const data = await response.json()
        setUsers(data.users || [])
      }
    } catch (error) {
      console.error('Failed to fetch users:', error)
    } finally {
      setLoading(false)
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-700'
      case 'manager': return 'bg-blue-100 text-blue-700'
      case 'manufacturer': return 'bg-purple-100 text-purple-700'
      case 'wholesaler': return 'bg-green-100 text-green-700'
      case 'sales': return 'bg-orange-100 text-orange-700'
      case 'supplier': return 'bg-indigo-100 text-indigo-700'
      case 'customer': return 'bg-pink-100 text-pink-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="p-3">
      <div className="mb-3">
        <h1 className="text-lg font-semibold text-charcoal-900">Users</h1>
        <p className="text-sm text-gray-600">Manage system users and roles</p>
      </div>

      <div className="card">
        {loading ? (
          <div className="text-center py-12">
            <UserCog className="w-16 h-16 text-gray-300 mx-auto mb-4 animate-pulse" />
            <p className="text-gray-600">Loading users...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Role</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-gray-500">No users found</td>
                  </tr>
                ) : (
                  users.map((user: any) => (
                    <tr key={user._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-semibold">{user.name}</td>
                      <td className="py-3 px-4">{user.email}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${getRoleColor(user.role)}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                          Active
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
                          <button className="p-1 text-purple-600 hover:bg-purple-50 rounded">
                            <Shield className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
        
        {/* Pagination */}
        <div className="flex items-center justify-between mt-4 px-4 py-2 border-t">
          <div className="text-sm text-gray-500">
            Showing 1-10 of {users.length} results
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