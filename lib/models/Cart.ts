import mongoose from 'mongoose'

export interface ICartItem {
  productId: string
  name: string
  price: number
  quantity: number
  image: string
  sku: string
}

export interface ICart extends mongoose.Document {
  userId: string
  items: ICartItem[]
  total: number
  createdAt: Date
  updatedAt: Date
}

const cartItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  image: { type: String, required: true },
  sku: { type: String, required: true },
})

const cartSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [cartItemSchema],
  total: { type: Number, default: 0 },
}, {
  timestamps: true,
})

cartSchema.pre('save', function(next) {
  this.total = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  next()
})

export default mongoose.models.Cart || mongoose.model<ICart>('Cart', cartSchema)