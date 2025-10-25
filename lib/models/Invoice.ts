import mongoose from 'mongoose'

const InvoiceItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true },
  quantity: { type: Number, required: true },
  rate: { type: Number, required: true },
  amount: { type: Number, required: true },
  hsn: { type: String, default: '7113' }
})

const CustomerDetailsSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  address: { type: String },
  gstin: { type: String }
})

const InvoiceSchema = new mongoose.Schema({
  invoiceNumber: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  customerDetails: CustomerDetailsSchema,
  items: [InvoiceItemSchema],
  subtotal: { type: Number, required: true },
  cgst: { type: Number, default: 0 },
  sgst: { type: Number, default: 0 },
  igst: { type: Number, default: 0 },
  total: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['draft', 'sent', 'paid', 'overdue', 'cancelled'], 
    default: 'draft' 
  },
  dueDate: { type: Date, required: true },
  createdBy: { type: String, required: true },
  updatedBy: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  notes: { type: String },
  terms: { type: String }
}, {
  timestamps: true
})

export default mongoose.models.Invoice || mongoose.model('Invoice', InvoiceSchema)