'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  FileText, Plus, Search, Filter, Download, Eye, Edit, 
  Send, Calendar, AlertCircle, CheckCircle,
  Clock, XCircle, Printer, IndianRupee
} from 'lucide-react'
import { exportToCSV, exportToJSON, generateInvoicePDF } from '@/lib/utils/export'

interface Invoice {
  id: string
  invoiceNumber: string
  customerName: string
  amount: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  dueDate: string
  createdAt: string
  items: any[]
  customerDetails: any
  subtotal: number
  cgst: number
  sgst: number
  total: number
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInvoices()
  }, [])

  const fetchInvoices = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/invoices?status=${filterStatus}`)
      if (response.ok) {
        const data = await response.json()
        setInvoices(data.invoices || [])
      } else {
        // Fallback to mock data
        const mockInvoices: Invoice[] = [
        {
          id: '1',
          invoiceNumber: 'INV-2024-001',
          customerName: 'Rajesh Jewelers',
          amount: 125000,
          status: 'paid',
          dueDate: '2024-01-15',
          createdAt: '2024-01-01',
          items: [
            { name: '22K Gold Necklace', sku: 'GN-001', quantity: 2, rate: 50000, amount: 100000, hsn: '7113' }
          ],
          customerDetails: {
            name: 'Rajesh Jewelers',
            email: 'rajesh@jewelers.com',
            phone: '+91 98765 43210',
            address: '123 Market Street, Mumbai, MH 400001',
            gstin: '27XXXXX1234X1ZX'
          },
          subtotal: 100000,
          cgst: 1500,
          sgst: 1500,
          total: 103000
        },
        {
          id: '2',
          invoiceNumber: 'INV-2024-002',
          customerName: 'Golden Palace',
          amount: 85000,
          status: 'sent',
          dueDate: '2024-01-20',
          createdAt: '2024-01-05',
          items: [
            { name: 'Diamond Ring Set', sku: 'DR-002', quantity: 1, rate: 75000, amount: 75000, hsn: '7113' }
          ],
          customerDetails: {
            name: 'Golden Palace',
            email: 'orders@goldenpalace.com',
            phone: '+91 87654 32109',
            address: '456 Jewelry Lane, Delhi, DL 110001'
          },
          subtotal: 75000,
          cgst: 1125,
          sgst: 1125,
          total: 77250
        },
        {
          id: '3',
          invoiceNumber: 'INV-2024-003',
          customerName: 'Silver Star Boutique',
          amount: 45000,
          status: 'overdue',
          dueDate: '2024-01-10',
          createdAt: '2023-12-28',
          items: [
            { name: 'Silver Chain Set', sku: 'SC-007', quantity: 3, rate: 15000, amount: 45000, hsn: '7113' }
          ],
          customerDetails: {
            name: 'Silver Star Boutique',
            email: 'info@silverstar.com',
            phone: '+91 76543 21098',
            address: '789 Silver Street, Pune, MH 411001'
          },
          subtotal: 45000,
          cgst: 675,
          sgst: 675,
          total: 46350
        },
        {
          id: '4',
          invoiceNumber: 'INV-2024-004',
          customerName: 'Platinum Designs',
          amount: 95000,
          status: 'draft',
          dueDate: '2024-01-25',
          createdAt: '2024-01-12',
          items: [
            { name: 'Platinum Bracelet', sku: 'PB-009', quantity: 1, rate: 90000, amount: 90000, hsn: '7113' }
          ],
          customerDetails: {
            name: 'Platinum Designs',
            email: 'contact@platinumdesigns.com',
            phone: '+91 65432 10987',
            address: '321 Design Avenue, Bangalore, KA 560001'
          },
          subtotal: 90000,
          cgst: 1350,
          sgst: 1350,
          total: 92700
        }
        ]
        setInvoices(mockInvoices)
      }
    } catch (error) {
      console.error('Failed to fetch invoices:', error)
      // Fallback to mock data
      const mockInvoices: Invoice[] = [
        {
          id: '1',
          invoiceNumber: 'INV-2024-001',
          customerName: 'Rajesh Jewelers',
          amount: 125000,
          status: 'paid',
          dueDate: '2024-01-15',
          createdAt: '2024-01-01',
          items: [
            { name: '22K Gold Necklace', sku: 'GN-001', quantity: 2, rate: 50000, amount: 100000, hsn: '7113' }
          ],
          customerDetails: {
            name: 'Rajesh Jewelers',
            email: 'rajesh@jewelers.com',
            phone: '+91 98765 43210',
            address: '123 Market Street, Mumbai, MH 400001',
            gstin: '27XXXXX1234X1ZX'
          },
          subtotal: 100000,
          cgst: 1500,
          sgst: 1500,
          total: 103000
        }
      ]
      setInvoices(mockInvoices)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'sent': return <Send className="w-4 h-4 text-blue-600" />
      case 'overdue': return <AlertCircle className="w-4 h-4 text-red-600" />
      case 'draft': return <Clock className="w-4 h-4 text-gray-600" />
      case 'cancelled': return <XCircle className="w-4 h-4 text-red-600" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-700 border-green-200'
      case 'sent': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'overdue': return 'bg-red-100 text-red-700 border-red-200'
      case 'draft': return 'bg-gray-100 text-gray-700 border-gray-200'
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'All' || invoice.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleExportCSV = () => {
    const exportData = filteredInvoices.map(invoice => ({
      'Invoice Number': invoice.invoiceNumber,
      'Customer': invoice.customerName,
      'Amount': invoice.amount,
      'Status': invoice.status,
      'Due Date': invoice.dueDate,
      'Created': invoice.createdAt
    }))
    exportToCSV(exportData, `invoices-${new Date().toISOString().split('T')[0]}`)
  }

  const handleExportJSON = () => {
    exportToJSON(filteredInvoices, `invoices-${new Date().toISOString().split('T')[0]}`)
  }

  const handlePrintInvoice = (invoice: Invoice) => {
    generateInvoicePDF(invoice)
  }

  const totalAmount = filteredInvoices.reduce((sum, inv) => sum + inv.amount, 0)
  const paidAmount = filteredInvoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0)
  const pendingAmount = totalAmount - paidAmount

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-charcoal-900">Invoice Management</h1>
          <p className="text-gray-600">Create, manage and track your invoices</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button 
            onClick={handleExportCSV}
            className="btn-outline flex items-center space-x-2 text-sm px-3 py-2"
          >
            <Download className="w-4 h-4" />
            <span>CSV</span>
          </button>
          <button 
            onClick={handleExportJSON}
            className="btn-outline flex items-center space-x-2 text-sm px-3 py-2"
          >
            <Download className="w-4 h-4" />
            <span>JSON</span>
          </button>
          <Link href="/dashboard/invoices/create" className="btn-primary text-sm px-3 py-2">
            <Plus className="w-4 h-4 mr-2" />
            Create Invoice
          </Link>
        </div>
      </div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-2 font-medium">Total Invoices</p>
                <p className="text-4xl font-bold text-charcoal-900">{invoices.length}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          
          <div className="card group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-2 font-medium">Total Amount</p>
                <p className="text-4xl font-bold text-charcoal-900">₹{totalAmount.toLocaleString()}</p>
              </div>
              <IndianRupee className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="card group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-2 font-medium">Paid Amount</p>
                <p className="text-4xl font-bold text-green-600">₹{paidAmount.toLocaleString()}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="card group hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-2 font-medium">Pending Amount</p>
                <p className="text-4xl font-bold text-red-600">₹{pendingAmount.toLocaleString()}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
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
                  placeholder="Search by invoice number or customer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-gold-500/20 focus:border-gold-500"
                />
              </div>
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-gold-500/20 focus:border-gold-500"
            >
              <option value="All">All Status</option>
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Invoices Table */}
        <div className="card">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-3xl flex items-center justify-center mx-auto mb-4 animate-pulse">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <p className="text-gray-600">Loading invoices...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Invoice #</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Customer</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Amount</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Status</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Due Date</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInvoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-4">
                        <div className="font-semibold text-charcoal-900">{invoice.invoiceNumber}</div>
                        <div className="text-sm text-gray-600">Created: {new Date(invoice.createdAt).toLocaleDateString()}</div>
                      </td>
                      <td className="py-4 px-4 font-medium">{invoice.customerName}</td>
                      <td className="py-4 px-4 font-bold text-lg">₹{invoice.amount.toLocaleString()}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(invoice.status)}`}>
                          {getStatusIcon(invoice.status)}
                          <span className="capitalize">{invoice.status}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span>{new Date(invoice.dueDate).toLocaleDateString()}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => handlePrintInvoice(invoice)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Print Invoice"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gold-600 hover:bg-gold-50 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          {invoice.status === 'draft' && (
                            <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                              <Send className="w-4 h-4" />
                            </button>
                          )}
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
              Showing 1-10 of {filteredInvoices.length} results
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