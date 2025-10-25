'use client'

import Link from 'next/link'
import { ShoppingBag, Users, Package, TrendingUp, Star, Award, Shield, Truck, Diamond, Gem, Crown, Sparkles, ArrowRight, Play, Eye, Heart, ShoppingCart } from 'lucide-react'
import { useState } from 'react'

export default function HomePage() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)

  const featuredProducts = [
    { id: 1, name: 'Royal Diamond Necklace', price: 185000, originalPrice: 220000, category: 'Necklaces', badge: 'Bestseller', rating: 4.9, reviews: 127 },
    { id: 2, name: 'Platinum Engagement Ring', price: 125000, originalPrice: 145000, category: 'Rings', badge: 'Premium', rating: 4.8, reviews: 89 },
    { id: 3, name: 'Gold Pearl Earrings', price: 45000, originalPrice: 52000, category: 'Earrings', badge: 'New', rating: 4.7, reviews: 156 },
    { id: 4, name: 'Designer Gold Bracelet', price: 65000, originalPrice: 75000, category: 'Bracelets', badge: 'Limited', rating: 4.8, reviews: 94 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-yellow-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-display text-2xl font-bold text-gradient flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg mr-3 flex items-center justify-center">
                <span className="text-white font-bold text-sm">AG</span>
              </div>
              Aurora Gold
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/shop" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">Collections</Link>
              <Link href="/about" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">Contact</Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">Dashboard</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/cart" className="text-gray-700 hover:text-yellow-600 transition-colors p-2">
                <ShoppingBag className="w-6 h-6" />
              </Link>
              <Link href="/auth/login" className="btn-primary">Login</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-transparent to-yellow-600/10"></div>
        <div className="container mx-auto px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 fade-in-up">
              <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Crown className="w-8 h-8 text-yellow-600" />
                  <span className="text-yellow-600 font-semibold text-lg">Since 1985</span>
                </div>
                <h1 className="font-display text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                  Exquisite <span className="gold-text">Jewelry</span> 
                  <br />Crafted with <span className="gold-text">Passion</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  Discover our timeless collection of handcrafted jewelry, where traditional artistry meets contemporary elegance. Each piece tells a story of luxury and sophistication.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <Link href="/shop" className="premium-button flex items-center justify-center space-x-3 group">
                  <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
                  <span>Explore Collection</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="flex items-center justify-center space-x-3 px-8 py-3 border-2 border-yellow-300 text-yellow-700 rounded-2xl font-semibold hover:bg-yellow-50 transition-all duration-300">
                  <Play className="w-5 h-5" />
                  <span>Watch Our Story</span>
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-yellow-200">
                <div className="text-center">
                  <div className="text-4xl font-bold gold-text mb-2">2000+</div>
                  <div className="text-gray-600 font-medium">Unique Designs</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold gold-text mb-2">50K+</div>
                  <div className="text-gray-600 font-medium">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold gold-text mb-2">38+</div>
                  <div className="text-gray-600 font-medium">Years Legacy</div>
                </div>
              </div>
            </div>
            
            <div className="relative bounce-in">
              <div className="relative w-full h-[500px] bg-gradient-to-br from-yellow-100 via-amber-100 to-yellow-200 rounded-3xl flex items-center justify-center shadow-2xl overflow-hidden">
                <div className="text-center relative z-10">
                  <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <Diamond className="w-16 h-16 text-white animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-yellow-800 mb-2">Premium Collection</h3>
                  <p className="text-yellow-700">Handcrafted Excellence</p>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-10 left-10 w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
                  <div className="absolute top-20 right-16 w-3 h-3 bg-yellow-500 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                  <div className="absolute bottom-20 left-20 w-5 h-5 bg-yellow-600 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
                  <div className="absolute bottom-10 right-10 w-4 h-4 bg-yellow-400 rounded-full animate-bounce" style={{animationDelay: '1.5s'}}></div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-white rounded-2xl shadow-2xl flex items-center justify-center border-4 border-yellow-200">
                <Award className="w-12 h-12 text-yellow-500" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl shadow-2xl flex items-center justify-center">
                <Gem className="w-10 h-10 text-white" />
              </div>
              <div className="absolute top-1/2 -left-4 w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full shadow-xl flex items-center justify-center">
                <Star className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Signature <span className="gold-text">Collections</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Each collection represents decades of craftsmanship, featuring the finest materials and most intricate designs that celebrate life's precious moments.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="jewelry-card text-center">
              <div className="relative overflow-hidden rounded-t-2xl">
                <div className="h-64 bg-gradient-to-br from-yellow-100 via-amber-100 to-yellow-200 flex items-center justify-center relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                    <Diamond className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 font-display">Diamond Collection</h3>
                <p className="text-gray-600 mb-4">Brilliant cut diamonds in exquisite settings</p>
                <Link href="/shop?category=Diamond" className="text-yellow-600 font-semibold hover:text-yellow-700 transition-colors flex items-center justify-center space-x-2">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            
            <div className="jewelry-card text-center">
              <div className="relative overflow-hidden rounded-t-2xl">
                <div className="h-64 bg-gradient-to-br from-yellow-200 via-yellow-300 to-yellow-400 flex items-center justify-center relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-full flex items-center justify-center">
                    <Crown className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 font-display">Gold Jewelry</h3>
                <p className="text-gray-600 mb-4">Pure gold crafted into timeless pieces</p>
                <Link href="/shop?category=Gold" className="text-yellow-600 font-semibold hover:text-yellow-700 transition-colors flex items-center justify-center space-x-2">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            
            <div className="jewelry-card text-center">
              <div className="relative overflow-hidden rounded-t-2xl">
                <div className="h-64 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 flex items-center justify-center relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center">
                    <Gem className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 font-display">Silver Collection</h3>
                <p className="text-gray-600 mb-4">Contemporary silver designs for modern elegance</p>
                <Link href="/shop?category=Silver" className="text-yellow-600 font-semibold hover:text-yellow-700 transition-colors flex items-center justify-center space-x-2">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            
            <div className="jewelry-card text-center">
              <div className="relative overflow-hidden rounded-t-2xl">
                <div className="h-64 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 flex items-center justify-center relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-400 to-slate-600 rounded-full flex items-center justify-center">
                    <Star className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 font-display">Platinum Elite</h3>
                <p className="text-gray-600 mb-4">Rare platinum pieces for the discerning</p>
                <Link href="/shop?category=Platinum" className="text-yellow-600 font-semibold hover:text-yellow-700 transition-colors flex items-center justify-center space-x-2">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-amber-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Featured <span className="gold-text">Masterpieces</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Handpicked pieces that represent the pinnacle of jewelry craftsmanship and design excellence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div 
                key={product.id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-yellow-100 group"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="relative overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-100 flex items-center justify-center relative">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-white font-bold text-lg">{product.category.charAt(0)}</span>
                      </div>
                      <span className="text-yellow-700 font-display text-sm font-medium">{product.category}</span>
                    </div>
                    
                    {/* Badge */}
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
                        -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                      </span>
                    </div>
                    
                    {/* Hover Actions */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent flex items-end justify-center transition-all duration-300 ${
                      hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <div className="flex space-x-2 mb-4">
                        <button className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-blue-500 hover:text-white transition-all duration-200 shadow-lg transform hover:scale-110">
                          <Eye size={18} />
                        </button>
                        <button className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-red-500 hover:text-white transition-all duration-200 shadow-lg transform hover:scale-110">
                          <Heart size={18} />
                        </button>
                        <button className="p-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-200 shadow-lg transform hover:scale-110">
                          <ShoppingCart size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="font-semibold text-lg text-gray-900 group-hover:text-yellow-600 transition-colors line-clamp-2 mb-3">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                      ))}
                      <span className="text-sm text-gray-600 ml-2 font-medium">({product.reviews} reviews)</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="font-bold text-xl text-yellow-600">₹{product.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/shop" className="premium-button inline-flex items-center space-x-3">
              <span>View All Products</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust & Heritage */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              The <span className="gold-text">Aurora Gold</span> Promise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              For nearly four decades, we've been crafting not just jewelry, but memories that last a lifetime. Our commitment to excellence is reflected in every piece we create.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Shield className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 font-display">Lifetime Warranty</h3>
              <p className="text-gray-600 leading-relaxed">
                Every piece comes with our comprehensive lifetime warranty, ensuring your investment is protected for generations to come.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Award className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 font-display">Certified Quality</h3>
              <p className="text-gray-600 leading-relaxed">
                All our jewelry is certified by international standards, guaranteeing authenticity, purity, and craftsmanship excellence.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Truck className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 font-display">Secure Delivery</h3>
              <p className="text-gray-600 leading-relaxed">
                Complimentary insured shipping worldwide with real-time tracking and white-glove delivery service for your peace of mind.
              </p>
            </div>
          </div>
          
          {/* Heritage Stats */}
          <div className="mt-20 bg-white/80 backdrop-blur-md rounded-3xl p-12 border border-yellow-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold gold-text mb-2">38+</div>
                <div className="text-gray-600 font-medium">Years of Heritage</div>
              </div>
              <div>
                <div className="text-4xl font-bold gold-text mb-2">50K+</div>
                <div className="text-gray-600 font-medium">Happy Families</div>
              </div>
              <div>
                <div className="text-4xl font-bold gold-text mb-2">2000+</div>
                <div className="text-gray-600 font-medium">Unique Designs</div>
              </div>
              <div>
                <div className="text-4xl font-bold gold-text mb-2">99.9%</div>
                <div className="text-gray-600 font-medium">Purity Guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/20 via-transparent to-yellow-400/20"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-4xl lg:text-6xl font-bold text-white mb-6">
              Begin Your <span className="gold-text">Jewelry Journey</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Discover the perfect piece that celebrates your unique story. From engagement rings to anniversary gifts, let us help you create memories that sparkle forever.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/shop" className="premium-button text-lg px-12 py-4">
                <Sparkles className="w-6 h-6 mr-3" />
                Explore Collections
              </Link>
              <Link href="/contact" className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-semibold py-4 px-12 rounded-2xl hover:bg-white/20 transition-all duration-300 text-lg">
                Book Consultation
              </Link>
            </div>
            
            {/* Decorative elements */}
            <div className="mt-16 flex justify-center space-x-8 opacity-60">
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <div className="w-2 h-2 bg-yellow-600 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="font-display text-2xl font-bold gold-text flex items-center">
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg mr-3 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AG</span>
                </div>
                Aurora Gold
              </div>
              <p className="text-gray-300 leading-relaxed">
                Crafting timeless jewelry with passion and precision since 1985. Where tradition meets contemporary elegance.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors cursor-pointer">
                  <span className="text-white font-bold text-sm">f</span>
                </div>
                <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors cursor-pointer">
                  <span className="text-white font-bold text-sm">t</span>
                </div>
                <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors cursor-pointer">
                  <span className="text-white font-bold text-sm">i</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-6 text-lg">Collections</h4>
              <ul className="space-y-3 text-gray-300">
                <li><Link href="/shop?category=Diamond" className="hover:text-yellow-400 transition-colors">Diamond Jewelry</Link></li>
                <li><Link href="/shop?category=Gold" className="hover:text-yellow-400 transition-colors">Gold Collection</Link></li>
                <li><Link href="/shop?category=Silver" className="hover:text-yellow-400 transition-colors">Silver Designs</Link></li>
                <li><Link href="/shop?category=Platinum" className="hover:text-yellow-400 transition-colors">Platinum Elite</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-6 text-lg">Services</h4>
              <ul className="space-y-3 text-gray-300">
                <li><Link href="/about" className="hover:text-yellow-400 transition-colors">Custom Design</Link></li>
                <li><Link href="/contact" className="hover:text-yellow-400 transition-colors">Consultation</Link></li>
                <li><Link href="#" className="hover:text-yellow-400 transition-colors">Repair & Maintenance</Link></li>
                <li><Link href="#" className="hover:text-yellow-400 transition-colors">Certification</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-6 text-lg">Support</h4>
              <ul className="space-y-3 text-gray-300">
                <li><Link href="/contact" className="hover:text-yellow-400 transition-colors">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-yellow-400 transition-colors">Size Guide</Link></li>
                <li><Link href="#" className="hover:text-yellow-400 transition-colors">Care Instructions</Link></li>
                <li><Link href="#" className="hover:text-yellow-400 transition-colors">Returns & Exchange</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400">&copy; 2024 Aurora Gold. All rights reserved. Crafted with ❤️ in India.</p>
              <div className="flex space-x-6 text-gray-400 text-sm">
                <Link href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</Link>
                <Link href="#" className="hover:text-yellow-400 transition-colors">Terms of Service</Link>
                <Link href="#" className="hover:text-yellow-400 transition-colors">Shipping Policy</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}