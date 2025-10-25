const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/aurora-gold-erp'

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  name: String,
  role: String,
  isActive: { type: Boolean, default: true }
}, { timestamps: true })

const productSchema = new mongoose.Schema({
  sku: String,
  name: String,
  category: String,
  subcategory: String,
  weight: Number,
  purity: Number,
  karat: Number,
  basePrice: Number,
  currentPrice: Number,
  stock: Number,
  images: [String],
  description: String,
  isActive: { type: Boolean, default: true }
}, { timestamps: true })

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')

    const User = mongoose.model('User', userSchema)
    const Product = mongoose.model('Product', productSchema)

    // Clear existing data
    await User.deleteMany({})
    await Product.deleteMany({})

    // Create users with all roles including manufacturer and wholesaler
    const users = [
      {
        name: 'Admin User',
        email: 'admin@auroragold.com',
        password: await bcrypt.hash('admin123', 12),
        role: 'admin'
      },
      {
        name: 'Manager User',
        email: 'manager@auroragold.com',
        password: await bcrypt.hash('manager123', 12),
        role: 'manager'
      },
      {
        name: 'Manufacturing Head',
        email: 'manufacturer@auroragold.com',
        password: await bcrypt.hash('mfg123', 12),
        role: 'manufacturer'
      },
      {
        name: 'Wholesale Manager',
        email: 'wholesaler@auroragold.com',
        password: await bcrypt.hash('wholesale123', 12),
        role: 'wholesaler'
      },
      {
        name: 'Sales Executive',
        email: 'sales@auroragold.com',
        password: await bcrypt.hash('sales123', 12),
        role: 'sales'
      },
      {
        name: 'Supplier Partner',
        email: 'supplier@auroragold.com',
        password: await bcrypt.hash('supplier123', 12),
        role: 'supplier'
      },
      {
        name: 'Customer User',
        email: 'customer@auroragold.com',
        password: await bcrypt.hash('customer123', 12),
        role: 'customer'
      }
    ]

    await User.insertMany(users)
    console.log('Users created with roles:', users.map(u => `${u.email} (${u.role})`))

    // Create comprehensive product catalog for gold manufacturing
    const products = [
      // Gold Jewelry
      {
        sku: 'GN-001',
        name: '22K Royal Gold Necklace',
        category: 'Gold',
        subcategory: 'Necklaces',
        weight: 25.5,
        purity: 91.6,
        karat: 22,
        basePrice: 85000,
        currentPrice: 85000,
        stock: 15,
        description: 'Elegant 22K gold necklace with intricate traditional design'
      },
      {
        sku: 'GR-002',
        name: '18K Gold Wedding Ring',
        category: 'Gold',
        subcategory: 'Rings',
        weight: 6.8,
        purity: 75.0,
        karat: 18,
        basePrice: 35000,
        currentPrice: 35000,
        stock: 25,
        description: 'Classic 18K gold wedding ring with smooth finish'
      },
      {
        sku: 'GE-003',
        name: 'Gold Pearl Earrings',
        category: 'Gold',
        subcategory: 'Earrings',
        weight: 12.3,
        purity: 91.6,
        karat: 22,
        basePrice: 45000,
        currentPrice: 45000,
        stock: 0,
        description: 'Beautiful 22K gold earrings with natural freshwater pearls'
      },
      {
        sku: 'GB-004',
        name: 'Designer Gold Bracelet',
        category: 'Gold',
        subcategory: 'Bracelets',
        weight: 18.7,
        purity: 91.6,
        karat: 22,
        basePrice: 65000,
        currentPrice: 65000,
        stock: 25,
        description: 'Contemporary 22K gold bracelet with modern geometric design'
      },
      // Diamond Jewelry
      {
        sku: 'DR-005',
        name: 'Platinum Diamond Ring',
        category: 'Diamond',
        subcategory: 'Rings',
        weight: 8.2,
        purity: 95.0,
        karat: 0,
        basePrice: 125000,
        currentPrice: 125000,
        stock: 3,
        description: 'Premium platinum ring with 1-carat certified diamond'
      },
      {
        sku: 'DN-006',
        name: 'Diamond Tennis Necklace',
        category: 'Diamond',
        subcategory: 'Necklaces',
        weight: 15.4,
        purity: 75.0,
        karat: 18,
        basePrice: 250000,
        currentPrice: 250000,
        stock: 5,
        description: '18K white gold tennis necklace with brilliant cut diamonds'
      },
      // Silver Collection
      {
        sku: 'SC-007',
        name: 'Sterling Silver Chain Set',
        category: 'Silver',
        subcategory: 'Chains',
        weight: 35.2,
        purity: 92.5,
        karat: 0,
        basePrice: 15000,
        currentPrice: 15000,
        stock: 50,
        description: 'Sterling silver chain set with matching pendant'
      },
      {
        sku: 'SR-008',
        name: 'Silver Oxidized Ring',
        category: 'Silver',
        subcategory: 'Rings',
        weight: 8.5,
        purity: 92.5,
        karat: 0,
        basePrice: 3500,
        currentPrice: 3500,
        stock: 100,
        description: 'Handcrafted oxidized silver ring with ethnic design'
      },
      // Platinum Collection
      {
        sku: 'PB-009',
        name: 'Platinum Bangle Set',
        category: 'Platinum',
        subcategory: 'Bangles',
        weight: 45.0,
        purity: 95.0,
        karat: 0,
        basePrice: 180000,
        currentPrice: 180000,
        stock: 8,
        description: 'Elegant platinum bangle set with mirror finish'
      },
      {
        sku: 'PE-010',
        name: 'Platinum Diamond Earrings',
        category: 'Platinum',
        subcategory: 'Earrings',
        weight: 12.8,
        purity: 95.0,
        karat: 0,
        basePrice: 95000,
        currentPrice: 95000,
        stock: 12,
        description: 'Platinum stud earrings with round brilliant diamonds'
      }
    ]

    await Product.insertMany(products)
    console.log('Products created:', products.length)

    console.log('\\n=== AURORA GOLD MANUFACTURING & WHOLESALE DEMO ACCOUNTS ===')
    console.log('Admin: admin@auroragold.com / admin123')
    console.log('Manager: manager@auroragold.com / manager123')
    console.log('Manufacturer: manufacturer@auroragold.com / mfg123')
    console.log('Wholesaler: wholesaler@auroragold.com / wholesale123')
    console.log('Sales: sales@auroragold.com / sales123')
    console.log('Supplier: supplier@auroragold.com / supplier123')
    console.log('Customer: customer@auroragold.com / customer123')
    console.log('\\n🏭 Gold Item Manufacturing & Wholesale ERP System Ready!')
    console.log('📊 Database seeded with', products.length, 'products and', users.length, 'users')
    
    process.exit(0)
  } catch (error) {
    console.error('Seed failed:', error)
    process.exit(1)
  }
}

seed()