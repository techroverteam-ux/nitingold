import mongoose from 'mongoose'

export interface IProduct extends mongoose.Document {
  sku: string
  name: string
  category: string
  subcategory: string
  weight: number
  purity: number
  karat: number
  basePrice: number
  currentPrice: number
  stock: number
  images: string[]
  description: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const productSchema = new mongoose.Schema({
  sku: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Gold', 'Diamond', 'Silver', 'Platinum'],
  },
  subcategory: {
    type: String,
    required: true,
  },
  weight: {
    type: Number,
    required: true,
  },
  purity: {
    type: Number,
    required: true,
  },
  karat: {
    type: Number,
    required: true,
  },
  basePrice: {
    type: Number,
    required: true,
  },
  currentPrice: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    default: 0,
  },
  images: [{
    type: String,
  }],
  description: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdBy: {
    type: String,
    required: true,
  },
  updatedBy: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
})

// Create indexes explicitly
productSchema.index({ category: 1, subcategory: 1 })
productSchema.index({ isActive: 1 })

export default mongoose.models.Product || mongoose.model<IProduct>('Product', productSchema)