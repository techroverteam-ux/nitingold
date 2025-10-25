'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Star, ShoppingCart, Filter, Search, Heart, Eye, Grid, List, Package, ChevronDown, Menu, X, SlidersHorizontal } from 'lucide-react'

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedMetal, setSelectedMetal] = useState('All')
  const [priceRange, setPriceRange] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const [cartItems, setCartItems] = useState<number[]>([])
  const [wishlistItems, setWishlistItems] = useState<number[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [selectedCategory, selectedMetal])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/products?category=${selectedCategory}&limit=20`)
      if (response.ok) {
        const data = await response.json()
        setProducts(data.products || [])
      } else {
        // Fallback to mock data
        setProducts(Array.from({ length: 12 }, (_, i) => ({
          _id: i + 1,
          name: `Premium ${['Gold Ring', 'Diamond Necklace', 'Platinum Bracelet', 'Gold Earrings', 'Silver Chain', 'Pearl Set'][i % 6]}`,
          price: 45000 + i * 15000,
          originalPrice: 55000 + i * 18000,
          rating: 4.5 + (i % 5) * 0.1,
          reviews: 50 + i * 10,
          category: ['Rings', 'Necklaces', 'Bracelets', 'Earrings', 'Chains', 'Sets'][i % 6],
          discount: 15 + (i % 3) * 5,
          badge: ['Bestseller', 'New', 'Limited', 'Premium'][i % 4],
          inStock: true,
          sku: `JW-${String(i + 1).padStart(3, '0')}`
        })))
      }
    } catch (error) {
      console.error('Failed to fetch products:', error)
      // Fallback to mock data
      setProducts(Array.from({ length: 12 }, (_, i) => ({
        _id: i + 1,
        name: `Premium ${['Gold Ring', 'Diamond Necklace', 'Platinum Bracelet', 'Gold Earrings', 'Silver Chain', 'Pearl Set'][i % 6]}`,
        price: 45000 + i * 15000,
        originalPrice: 55000 + i * 18000,
        rating: 4.5 + (i % 5) * 0.1,
        reviews: 50 + i * 10,
        category: ['Rings', 'Necklaces', 'Bracelets', 'Earrings', 'Chains', 'Sets'][i % 6],
        discount: 15 + (i % 3) * 5,
        badge: ['Bestseller', 'New', 'Limited', 'Premium'][i % 4],
        inStock: true,
        sku: `JW-${String(i + 1).padStart(3, '0')}`
      })))
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter(product => {
    if (!product) return false
    const price = product.price || product.currentPrice || 0
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesMetal = selectedMetal === 'All' || 
      (product.name && product.name.toLowerCase().includes(selectedMetal.toLowerCase()))
    const matchesPrice = priceRange === 'All' || 
      (priceRange === '0-50000' && price <= 50000) ||
      (priceRange === '50000-100000' && price > 50000 && price <= 100000) ||
      (priceRange === '100000-200000' && price > 100000 && price <= 200000) ||
      (priceRange === '200000+' && price > 200000)
    const matchesSearch = !searchQuery || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesCategory && matchesMetal && matchesPrice && matchesSearch
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return (a.price || a.currentPrice || 0) - (b.price || b.currentPrice || 0)
      case 'price-high': return (b.price || b.currentPrice || 0) - (a.price || a.currentPrice || 0)
      case 'rating': return b.rating - a.rating
      case 'newest': return b.id - a.id
      default: return 0
    }
  })

  const addToCart = async (productId: string | number) => {
    try {
      const response = await fetch('/api/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity: 1 })
      })
      
      if (response.ok) {
        if (!cartItems.includes(productId)) {
          setCartItems(prev => [...prev, productId])
        }
        alert('✅ Added to cart successfully!')
      } else {
        alert('⚠️ Please login to add items to cart')
      }
    } catch (error) {
      alert('⚠️ Failed to add to cart')
    }
  }

  const addToWishlist = (productId: number) => {
    setWishlistItems(prev => {
      const isInWishlist = prev.includes(productId)
      if (isInWishlist) {
        alert('💔 Removed from wishlist')
        return prev.filter(id => id !== productId)
      } else {
        alert('❤️ Added to wishlist!')
        return [...prev, productId]
      }
    })
  }

  const viewProduct = (productId: number) => {
    window.location.href = `/shop/product/${productId}`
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
            
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Search for gold, diamond, silver jewelry..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-yellow-200 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 bg-yellow-50/50"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden p-2 text-gray-600 hover:text-yellow-600"
              >
                <Menu className="w-6 h-6" />
              </button>
              <Link href="/cart" className="relative p-2 text-gray-600 hover:text-yellow-600 transition-colors">
                <ShoppingCart className="w-6 h-6" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {cartItems.length}
                  </span>
                )}
              </Link>
              <Link href="/auth/login" className="btn-primary text-sm px-6 py-2">Login</Link>
            </div>
          </div>
          
          {/* Mobile Search */}
          <div className="md:hidden mt-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search jewelry..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-yellow-200 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 bg-yellow-50/50"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-yellow-100">
        <div className="container mx-auto px-4 sm:px-6 py-3">
          <nav className="text-sm text-gray-600">
            <Link href="/" className="hover:text-yellow-600">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-yellow-600 font-medium">Jewelry Collection</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl shadow-lg border border-yellow-100 overflow-hidden">
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-4">
                <h3 className="font-semibold text-lg text-white flex items-center justify-between">
                  <span className="flex items-center">
                    <SlidersHorizontal className="w-5 h-5 mr-2" />
                    Refine Your Search
                  </span>
                  <button 
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden text-white hover:text-yellow-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </h3>
              </div>
              
              <div className="p-6">
              
                <div className="space-y-6">
                  {/* Category Filter */}
                  <div>
                    <h4 className="font-semibold mb-4 text-gray-800 border-b border-yellow-100 pb-2">Jewelry Type</h4>
                    <div className="space-y-3">
                      {['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Chains', 'Sets'].map((cat) => (
                        <label key={cat} className="flex items-center cursor-pointer group">
                          <input 
                            type="radio" 
                            name="category"
                            value={cat}
                            checked={selectedCategory === cat}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="mr-3 text-yellow-500 focus:ring-yellow-500" 
                          />
                          <span className="text-gray-700 group-hover:text-yellow-600 transition-colors">{cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  {/* Metal Type Filter */}
                  <div>
                    <h4 className="font-semibold mb-4 text-gray-800 border-b border-yellow-100 pb-2">Metal & Gemstone</h4>
                    <div className="space-y-3">
                      {['All', 'Gold', 'Silver', 'Platinum', 'Diamond'].map((metal) => (
                        <label key={metal} className="flex items-center cursor-pointer group">
                          <input 
                            type="radio" 
                            name="metal"
                            value={metal}
                            checked={selectedMetal === metal}
                            onChange={(e) => setSelectedMetal(e.target.value)}
                            className="mr-3 text-yellow-500 focus:ring-yellow-500" 
                          />
                          <span className="text-gray-700 group-hover:text-yellow-600 transition-colors">{metal}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  {/* Price Range Filter */}
                  <div>
                    <h4 className="font-semibold mb-4 text-gray-800 border-b border-yellow-100 pb-2">Price Range</h4>
                    <div className="space-y-3">
                      {[
                        { label: 'All Prices', value: 'All' },
                        { label: 'Under ₹50,000', value: '0-50000' },
                        { label: '₹50,000 - ₹1,00,000', value: '50000-100000' },
                        { label: '₹1,00,000 - ₹2,00,000', value: '100000-200000' },
                        { label: 'Above ₹2,00,000', value: '200000+' }
                      ].map((range) => (
                        <label key={range.value} className="flex items-center cursor-pointer group">
                          <input 
                            type="radio" 
                            name="priceRange"
                            value={range.value}
                            checked={priceRange === range.value}
                            onChange={(e) => setPriceRange(e.target.value)}
                            className="mr-3 text-yellow-500 focus:ring-yellow-500" 
                          />
                          <span className="text-gray-700 group-hover:text-yellow-600 transition-colors">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  {/* Clear Filters */}
                  <div className="pt-4 border-t border-yellow-100">
                    <button 
                      onClick={() => {
                        setSelectedCategory('All')
                        setSelectedMetal('All')
                        setPriceRange('All')
                        setSearchQuery('')
                      }}
                      className="w-full py-2 px-4 border border-yellow-300 text-yellow-700 rounded-lg hover:bg-yellow-50 transition-colors"
                    >
                      Clear All Filters
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="flex-1">
            {/* Hero Banner */}
            <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl p-8 mb-6 text-white">
              <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">Exquisite Jewelry Collection</h1>
              <p className="text-yellow-100 text-lg">Discover timeless elegance crafted with precision and passion</p>
            </div>
            
            {/* Toolbar */}
            <div className="bg-white rounded-xl shadow-sm border border-yellow-100 p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center space-x-4">
                  <p className="text-gray-600 font-medium">
                    <span className="text-yellow-600 font-semibold">{filteredProducts.length}</span> Products Found
                  </p>
                  {(selectedCategory !== 'All' || selectedMetal !== 'All' || priceRange !== 'All' || searchQuery) && (
                    <div className="flex items-center space-x-2">
                      {selectedCategory !== 'All' && (
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                          {selectedCategory}
                        </span>
                      )}
                      {selectedMetal !== 'All' && (
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                          {selectedMetal}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-4">
                  {/* View Mode Toggle */}
                  <div className="flex bg-yellow-100 rounded-xl p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg transition-colors ${
                        viewMode === 'grid' ? 'bg-white shadow-sm text-yellow-600' : 'text-gray-600 hover:text-yellow-600'
                      }`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg transition-colors ${
                        viewMode === 'list' ? 'bg-white shadow-sm text-yellow-600' : 'text-gray-600 hover:text-yellow-600'
                      }`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none px-4 py-2 pr-8 border-2 border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 bg-white text-gray-700"
                    >
                      <option value="featured">Featured</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="newest">Newest First</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-spin">
                  <Package className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Loading Exquisite Jewelry</h3>
                <p className="text-gray-500">Please wait while we fetch our finest collection...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-600 mb-3">No Jewelry Found</h3>
                <p className="text-gray-500 mb-6">We couldn't find any products matching your criteria</p>
                <button 
                  onClick={() => {
                    setSelectedCategory('All')
                    setSelectedMetal('All')
                    setPriceRange('All')
                    setSearchQuery('')
                  }}
                  className="btn-primary"
                >
                  View All Products
                </button>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-6'}>
                {filteredProducts.map((product) => (
                  <div key={product._id || product.id} className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-yellow-100 group ${viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''}`}>
                    <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-full sm:w-64 flex-shrink-0' : ''}`}>
                      <div className="aspect-square bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-100 flex items-center justify-center relative">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-white font-bold text-lg">{product.category.charAt(0)}</span>
                          </div>
                          <span className="text-yellow-700 font-display text-sm font-medium">{product.category}</span>
                        </div>
                        
                        {/* Badges */}
                        <div className="absolute top-3 left-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold shadow-sm ${
                            product.badge === 'Bestseller' ? 'bg-emerald-500 text-white' :
                            product.badge === 'Premium' ? 'bg-purple-500 text-white' :
                            product.badge === 'New' ? 'bg-blue-500 text-white' :
                            'bg-red-500 text-white'
                          }`}>
                            {product.badge}
                          </span>
                        </div>

                        <div className="absolute top-3 right-3">
                          <span className="bg-gradient-to-r from-red-500 to-red-600 text-white px-2 py-1 rounded-full text-xs font-bold shadow-sm">
                            -{product.discount}%
                          </span>
                        </div>
                        
                        {/* Hover Actions */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent flex items-end justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <div className="flex space-x-2 mb-4">
                            <button 
                              onClick={() => viewProduct(product._id || product.id)}
                              className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-blue-500 hover:text-white transition-all duration-200 shadow-lg transform hover:scale-110"
                              title="Quick View"
                            >
                              <Eye size={18} />
                            </button>
                            <button 
                              onClick={() => addToWishlist(product._id || product.id)}
                              className={`p-3 backdrop-blur-sm rounded-full transition-all duration-200 shadow-lg transform hover:scale-110 ${
                                wishlistItems.includes(product._id || product.id) 
                                  ? 'bg-red-500 text-white' 
                                  : 'bg-white/90 hover:bg-red-500 hover:text-white'
                              }`}
                              title="Add to Wishlist"
                            >
                              <Heart size={18} />
                            </button>
                            <button 
                              onClick={() => addToCart(product._id || product.id)}
                              className="p-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-200 shadow-lg transform hover:scale-110"
                              title="Add to Cart"
                            >
                              <ShoppingCart size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className={`p-5 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-lg text-gray-900 group-hover:text-yellow-600 transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                        {product.inStock && (
                          <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium ml-2">
                            In Stock
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-500 text-sm mb-3 font-mono">SKU: {product.sku}</p>
                      
                      <div className="flex items-center mb-4">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                          ))}
                          <span className="text-sm text-gray-600 ml-2 font-medium">({product.reviews} reviews)</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="font-bold text-xl text-yellow-600">₹{(product.price || product.currentPrice || 0).toLocaleString()}</span>
                          <span className="text-sm text-gray-500 line-through">₹{(product.originalPrice || product.basePrice || 0).toLocaleString()}</span>
                        </div>
                        
                        {viewMode === 'list' && (
                          <button 
                            onClick={() => addToCart(product._id || product.id)}
                            className="btn-primary text-sm px-6 py-2"
                          >
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <div className="bg-white rounded-2xl shadow-lg border border-yellow-100 p-2">
                <div className="flex items-center space-x-1">
                  <button className="px-4 py-2 text-gray-500 hover:text-yellow-600 transition-colors rounded-xl hover:bg-yellow-50">
                    Previous
                  </button>
                  {[1, 2, 3, 4, 5].map((page) => (
                    <button 
                      key={page} 
                      className={`px-4 py-2 rounded-xl transition-all duration-200 font-medium ${
                        page === 1 
                          ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-md' 
                          : 'text-gray-700 hover:bg-yellow-100 hover:text-yellow-700'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button className="px-4 py-2 text-gray-500 hover:text-yellow-600 transition-colors rounded-xl hover:bg-yellow-50">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Cart */}
      <Link href="/cart" className="fixed bottom-6 right-6 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-50 hover:scale-110">
        <ShoppingCart className="w-6 h-6" />
        {cartItems.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold animate-bounce">
            {cartItems.length}
          </span>
        )}
      </Link>
      
      {/* Mobile Filter Overlay */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setShowFilters(false)} />
      )}
    </div>
  )
}