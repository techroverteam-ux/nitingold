'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { 
  Star, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw, 
  Award, ChevronLeft, ChevronRight, Minus, Plus, Info, Check,
  Diamond, Gem, Scale, Ruler, Eye, ArrowLeft
} from 'lucide-react'

export default function ProductDetailPage() {
  const params = useParams()
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [activeTab, setActiveTab] = useState('details')

  useEffect(() => {
    fetchProduct()
  }, [params.id])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      // Mock product data - replace with actual API call
      const mockProduct = {
        _id: params.id,
        name: 'Exquisite Diamond Gold Ring',
        category: 'Rings',
        subcategory: 'Diamond Rings',
        price: 125000,
        originalPrice: 150000,
        discount: 17,
        rating: 4.8,
        reviews: 156,
        sku: 'JW-001',
        weight: 3.5,
        purity: 18,
        karat: 18,
        description: 'A stunning piece of craftsmanship featuring brilliant cut diamonds set in 18K gold. This ring represents the perfect blend of traditional artistry and contemporary design.',
        images: [
          '/api/placeholder/600/600',
          '/api/placeholder/600/600',
          '/api/placeholder/600/600',
          '/api/placeholder/600/600'
        ],
        inStock: true,
        stock: 5,
        features: [
          'Certified Diamonds',
          '18K Gold Purity',
          'Handcrafted Design',
          'Lifetime Warranty',
          'Free Resizing'
        ],
        specifications: {
          'Metal Type': '18K Gold',
          'Diamond Quality': 'VVS1',
          'Diamond Weight': '0.75 Carat',
          'Ring Size': 'Adjustable',
          'Occasion': 'Wedding, Engagement',
          'Gender': 'Women'
        }
      }
      setProduct(mockProduct)
    } catch (error) {
      console.error('Failed to fetch product:', error)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async () => {
    try {
      const response = await fetch('/api/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product._id, quantity })
      })
      
      if (response.ok) {
        alert('✅ Added to cart successfully!')
      } else {
        alert('⚠️ Please login to add items to cart')
      }
    } catch (error) {
      alert('⚠️ Failed to add to cart')
    }
  }

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    alert(isWishlisted ? '💔 Removed from wishlist' : '❤️ Added to wishlist!')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-spin">
            <Diamond className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Loading Product Details</h3>
          <p className="text-gray-500">Please wait while we fetch the product information...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-gray-600 mb-3">Product Not Found</h3>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist</p>
          <Link href="/shop" className="btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-yellow-100">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="font-display text-2xl font-bold text-gradient flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg mr-3 flex items-center justify-center">
                <span className="text-white font-bold text-sm">AG</span>
              </div>
              Aurora Gold
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link href="/cart" className="relative p-2 text-gray-600 hover:text-yellow-600 transition-colors">
                <ShoppingCart className="w-6 h-6" />
              </Link>
              <Link href="/auth/login" className="btn-primary text-sm px-6 py-2">Login</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-yellow-100">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <nav className="text-sm text-gray-600 flex items-center">
              <Link href="/" className="hover:text-yellow-600">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/shop" className="hover:text-yellow-600">Shop</Link>
              <span className="mx-2">/</span>
              <Link href={`/shop?category=${product.category}`} className="hover:text-yellow-600">{product.category}</Link>
              <span className="mx-2">/</span>
              <span className="text-yellow-600 font-medium">{product.name}</span>
            </nav>
            <Link href="/shop" className="flex items-center text-gray-600 hover:text-yellow-600 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Shop
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative bg-white rounded-2xl shadow-lg border border-yellow-100 overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-100 flex items-center justify-center relative">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Diamond className="w-12 h-12 text-white" />
                  </div>
                  <span className="text-yellow-700 font-display text-xl font-medium">{product.category}</span>
                </div>
                
                {/* Discount Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    -{product.discount}% OFF
                  </span>
                </div>
              </div>
            </div>
            
            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-xl border-2 transition-all duration-200 ${
                    selectedImage === index 
                      ? 'border-yellow-500 shadow-lg' 
                      : 'border-yellow-200 hover:border-yellow-400'
                  }`}
                >
                  <div className="w-full h-full bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-lg flex items-center justify-center">
                    <Gem className="w-6 h-6 text-yellow-600" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-gray-600 text-lg">{product.subcategory}</p>
              <p className="text-gray-500 font-mono text-sm mt-1">SKU: {product.sku}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                ))}
                <span className="ml-2 text-gray-600 font-medium">{product.rating}</span>
              </div>
              <span className="text-gray-500">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-2xl p-6 border border-yellow-200">
              <div className="flex items-center space-x-4 mb-3">
                <span className="text-3xl font-bold text-yellow-600">₹{product.price.toLocaleString()}</span>
                <span className="text-xl text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Save ₹{(product.originalPrice - product.price).toLocaleString()}
                </span>
              </div>
              <p className="text-gray-600 text-sm">Inclusive of all taxes • Free shipping above ₹50,000</p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 bg-white rounded-xl p-4 border border-yellow-100">
                <Scale className="w-6 h-6 text-yellow-600" />
                <div>
                  <p className="font-semibold text-gray-900">{product.weight}g</p>
                  <p className="text-sm text-gray-600">Weight</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white rounded-xl p-4 border border-yellow-100">
                <Award className="w-6 h-6 text-yellow-600" />
                <div>
                  <p className="font-semibold text-gray-900">{product.karat}K Gold</p>
                  <p className="text-sm text-gray-600">Purity</p>
                </div>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="font-semibold text-gray-900">Quantity:</span>
                <div className="flex items-center border-2 border-yellow-200 rounded-xl">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-yellow-50 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 font-semibold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-2 hover:bg-yellow-50 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-sm text-gray-600">({product.stock} available)</span>
              </div>

              <div className="flex space-x-4">
                <button 
                  onClick={addToCart}
                  className="flex-1 btn-primary flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
                <button 
                  onClick={toggleWishlist}
                  className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                    isWishlisted 
                      ? 'bg-red-500 border-red-500 text-white' 
                      : 'border-yellow-300 text-yellow-600 hover:bg-yellow-50'
                  }`}
                >
                  <Heart className="w-6 h-6" />
                </button>
                <button className="p-4 rounded-2xl border-2 border-yellow-300 text-yellow-600 hover:bg-yellow-50 transition-colors">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-xl border border-yellow-100">
                <Truck className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">Free Shipping</p>
                <p className="text-xs text-gray-600">Above ₹50,000</p>
              </div>
              <div className="text-center p-4 bg-white rounded-xl border border-yellow-100">
                <Shield className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">Lifetime Warranty</p>
                <p className="text-xs text-gray-600">Certified Quality</p>
              </div>
              <div className="text-center p-4 bg-white rounded-xl border border-yellow-100">
                <RotateCcw className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">Easy Returns</p>
                <p className="text-xs text-gray-600">30 Day Policy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl shadow-lg border border-yellow-100 overflow-hidden">
            <div className="border-b border-yellow-100">
              <div className="flex space-x-8 px-6">
                {['details', 'specifications', 'reviews'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-2 border-b-2 font-semibold capitalize transition-colors ${
                      activeTab === tab
                        ? 'border-yellow-500 text-yellow-600'
                        : 'border-transparent text-gray-600 hover:text-yellow-600'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'details' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Product Description</h3>
                    <p className="text-gray-700 leading-relaxed">{product.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {product.features.map((feature: string, index: number) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Technical Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center py-3 border-b border-gray-100">
                        <span className="font-medium text-gray-900">{key}</span>
                        <span className="text-gray-700">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Customer Reviews</h3>
                  <div className="text-center py-12">
                    <Eye className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Reviews feature coming soon</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}