'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Plus, Trash2, Calculator, Save, Send, Eye } from 'lucide-react'

interface InvoiceItem {
  id: string
  name: string
  sku: string
  quantity: number
  rate: number
  amount: number
  hsn: string
}

export default function CreateInvoicePage() {
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    gstin: ''
  })

  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', name: '', sku: '', quantity: 1, rate: 0, amount: 0, hsn: '7113' }
  ])

  const [invoiceDetails, setInvoiceDetails] = useState({
    dueDate: '',
    notes: ''
  })

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      name: '',
      sku: '',
      quantity: 1,
      rate: 0,
      amount: 0,
      hsn: '7113'
    }
    setItems([...items, newItem])
  }

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value }
        if (field === 'quantity' || field === 'rate') {
          updatedItem.amount = updatedItem.quantity * updatedItem.rate
        }
        return updatedItem
      }
      return item
    }))
  }

  const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
  const cgst = subtotal * 0.015 // 1.5%
  const sgst = subtotal * 0.015 // 1.5%
  const total = subtotal + cgst + sgst

  const handleSave = (status: 'draft' | 'sent') => {
    const invoice = {
      customerDetails,
      items,
      subtotal,
      cgst,
      sgst,
      total,
      status,
      dueDate: invoiceDetails.dueDate,
      notes: invoiceDetails.notes
    }
    console.log('Saving invoice:', invoice)
    // API call would go here
  }

  const handlePreview = () => {
    const invoice = {
      invoiceNumber: 'INV-2024-PREVIEW',
      customerDetails,
      items,
      subtotal,
      cgst,
      sgst,
      total,
      createdAt: new Date().toISOString(),
      dueDate: invoiceDetails.dueDate,
      notes: invoiceDetails.notes
    }
    
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice Preview</title>
        <style>
          body { font-family: 'Inter', Arial, sans-serif; margin: 0; padding: 20px; background: #f8f9fa; }
          .invoice-container { max-width: 800px; margin: 0 auto; background: white; padding: 40px; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
          .header { text-align: center; margin-bottom: 40px; border-bottom: 3px solid #C7A252; padding-bottom: 20px; }
          .company-name { font-size: 32px; font-weight: bold; color: #C7A252; margin-bottom: 10px; }
          .company-tagline { color: #666; font-size: 16px; }
          .invoice-details { display: flex; justify-content: space-between; margin-bottom: 40px; }
          .invoice-info { background: #f8f9fa; padding: 20px; border-radius: 15px; }
          .customer-details { margin-bottom: 40px; background: #f8f9fa; padding: 20px; border-radius: 15px; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 30px; border-radius: 15px; overflow: hidden; }
          th, td { padding: 15px; text-align: left; border-bottom: 1px solid #eee; }
          th { background: linear-gradient(135deg, #C7A252, #B8923A); color: white; font-weight: 600; }
          .item-row:hover { background: #f8f9fa; }
          .total-section { background: linear-gradient(135deg, #f8f9fa, #e9ecef); padding: 20px; border-radius: 15px; }
          .total-row { display: flex; justify-content: space-between; margin-bottom: 10px; }
          .grand-total { font-size: 24px; font-weight: bold; color: #C7A252; border-top: 2px solid #C7A252; padding-top: 15px; margin-top: 15px; }
          .footer { margin-top: 40px; text-align: center; color: #666; border-top: 2px solid #eee; padding-top: 20px; }
          .text-right { text-align: right; }
          .notes { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 10px; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="invoice-container">
          <div class="header">
            <div class="company-name">Aurora Gold Manufacturing</div>
            <div class="company-tagline">Premium Jewelry Solutions</div>
            <div style="margin-top: 10px; font-size: 14px;">GST: 27XXXXX1234X1ZX | PAN: XXXXX1234X</div>
          </div>
          
          <div class="invoice-details">
            <div class="invoice-info">
              <strong>Invoice #:</strong> ${invoice.invoiceNumber}<br>
              <strong>Date:</strong> ${new Date().toLocaleDateString('en-IN')}<br>
              <strong>Due Date:</strong> ${invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString('en-IN') : 'Not specified'}
            </div>
            <div style="text-align: right;">
              <div style="background: #e3f2fd; padding: 10px 20px; border-radius: 10px; color: #1976d2; font-weight: bold;">
                PREVIEW
              </div>
            </div>
          </div>
          
          <div class="customer-details">
            <strong>Bill To:</strong><br>
            ${invoice.customerDetails.name || 'Customer Name'}<br>
            ${invoice.customerDetails.address || 'Customer Address'}<br>
            ${invoice.customerDetails.phone ? `Phone: ${invoice.customerDetails.phone}<br>` : ''}
            ${invoice.customerDetails.email ? `Email: ${invoice.customerDetails.email}<br>` : ''}
            ${invoice.customerDetails.gstin ? `GSTIN: ${invoice.customerDetails.gstin}` : ''}
          </div>
          
          <table>
            <thead>
              <tr>
                <th>Item Description</th>
                <th>HSN</th>
                <th>Qty</th>
                <th>Rate</th>
                <th class="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${invoice.items.map((item, index) => `
                <tr class="item-row">
                  <td>
                    <strong>${item.name || `Item ${index + 1}`}</strong><br>
                    <small style="color: #666;">SKU: ${item.sku || 'N/A'}</small>
                  </td>
                  <td>${item.hsn}</td>
                  <td>${item.quantity}</td>
                  <td>₹${item.rate.toLocaleString('en-IN')}</td>
                  <td class="text-right">₹${item.amount.toLocaleString('en-IN')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          
          <div class="total-section">
            <div class="total-row">
              <span>Subtotal:</span>
              <span>₹${invoice.subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div class="total-row">
              <span>CGST (1.5%):</span>
              <span>₹${invoice.cgst.toLocaleString('en-IN')}</span>
            </div>
            <div class="total-row">
              <span>SGST (1.5%):</span>
              <span>₹${invoice.sgst.toLocaleString('en-IN')}</span>
            </div>
            <div class="total-row grand-total">
              <span>Total Amount:</span>
              <span>₹${invoice.total.toLocaleString('en-IN')}</span>
            </div>
          </div>
          
          ${invoice.notes ? `<div class="notes"><strong>Notes:</strong><br>${invoice.notes}</div>` : ''}
          
          <div class="footer">
            <p><strong>Thank you for your business!</strong></p>
            <p>Aurora Gold Manufacturing - Crafting Excellence Since 1995</p>
            <p style="font-size: 12px; margin-top: 20px;">This is a computer generated invoice and does not require signature.</p>
          </div>
        </div>
      </body>
      </html>
    `
    
    printWindow.document.write(html)
    printWindow.document.close()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/invoices" className="p-2 hover:bg-gray-100 rounded-2xl transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </Link>
              <div>
                <h1 className="font-display text-3xl font-bold text-charcoal-900">Create Invoice</h1>
                <p className="text-gray-600 font-medium">Generate a new invoice for your customer</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={handlePreview}
                className="btn-outline flex items-center space-x-2"
              >
                <Eye className="w-5 h-5" />
                <span>Preview</span>
              </button>
              <button 
                onClick={() => handleSave('draft')}
                className="btn-outline flex items-center space-x-2"
              >
                <Save className="w-5 h-5" />
                <span>Save Draft</span>
              </button>
              <button 
                onClick={() => handleSave('sent')}
                className="btn-primary flex items-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Invoice</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Invoice Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Customer Details */}
            <div className="card">
              <h3 className="font-semibold text-xl mb-6">Customer Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Customer Name</label>
                  <input
                    type="text"
                    value={customerDetails.name}
                    onChange={(e) => setCustomerDetails({...customerDetails, name: e.target.value})}
                    className="input-field"
                    placeholder="Enter customer name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={customerDetails.email}
                    onChange={(e) => setCustomerDetails({...customerDetails, email: e.target.value})}
                    className="input-field"
                    placeholder="customer@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={customerDetails.phone}
                    onChange={(e) => setCustomerDetails({...customerDetails, phone: e.target.value})}
                    className="input-field"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">GSTIN (Optional)</label>
                  <input
                    type="text"
                    value={customerDetails.gstin}
                    onChange={(e) => setCustomerDetails({...customerDetails, gstin: e.target.value})}
                    className="input-field"
                    placeholder="27XXXXX1234X1ZX"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                  <textarea
                    value={customerDetails.address}
                    onChange={(e) => setCustomerDetails({...customerDetails, address: e.target.value})}
                    className="input-field h-24 resize-none"
                    placeholder="Enter complete address"
                  />
                </div>
              </div>
            </div>

            {/* Invoice Items */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-xl">Invoice Items</h3>
                <button 
                  onClick={addItem}
                  className="btn-outline flex items-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Item</span>
                </button>
              </div>
              
              <div className="space-y-4">
                {items.map((item, index) => (
                  <div key={item.id} className="p-6 bg-gray-50 rounded-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Item Name</label>
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                          className="input-field"
                          placeholder="Product name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">SKU</label>
                        <input
                          type="text"
                          value={item.sku}
                          onChange={(e) => updateItem(item.id, 'sku', e.target.value)}
                          className="input-field"
                          placeholder="SKU"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
                          className="input-field"
                          min="1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Rate (₹)</label>
                        <input
                          type="number"
                          value={item.rate}
                          onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                          className="input-field"
                          min="0"
                          step="0.01"
                        />
                      </div>
                      <div className="flex items-end">
                        <div className="flex-1">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                          <div className="input-field bg-gray-100 text-gray-600">
                            ₹{item.amount.toLocaleString()}
                          </div>
                        </div>
                        {items.length > 1 && (
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-2 p-3 text-red-600 hover:bg-red-50 rounded-2xl transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Details */}
            <div className="card">
              <h3 className="font-semibold text-xl mb-6">Additional Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Due Date</label>
                  <input
                    type="date"
                    value={invoiceDetails.dueDate}
                    onChange={(e) => setInvoiceDetails({...invoiceDetails, dueDate: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Notes (Optional)</label>
                  <textarea
                    value={invoiceDetails.notes}
                    onChange={(e) => setInvoiceDetails({...invoiceDetails, notes: e.target.value})}
                    className="input-field h-24 resize-none"
                    placeholder="Additional notes or terms"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <h3 className="font-semibold text-xl mb-6 flex items-center">
                <Calculator className="w-5 h-5 mr-2 text-gold-500" />
                Invoice Summary
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">CGST (1.5%):</span>
                  <span className="font-medium">₹{cgst.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">SGST (1.5%):</span>
                  <span className="font-medium">₹{sgst.toLocaleString()}</span>
                </div>
                
                <hr className="border-gray-200" />
                
                <div className="flex justify-between text-2xl font-bold">
                  <span className="text-charcoal-900">Total:</span>
                  <span className="text-gold-600">₹{total.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-gold-50 rounded-2xl border border-gold-200">
                <p className="text-sm text-gold-700 font-medium">
                  💡 GST is calculated at 3% (1.5% CGST + 1.5% SGST) as per jewelry taxation rules.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}