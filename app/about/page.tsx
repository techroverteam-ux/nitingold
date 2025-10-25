'use client'

import Link from 'next/link'
import { Award, Users, Gem, Shield, Star, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="font-display text-2xl font-bold text-gradient">Aurora Gold</Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/shop" className="text-gray-600 hover:text-gold-600">Shop</Link>
              <Link href="/about" className="text-gold-600 font-semibold">About</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gold-600">Contact</Link>
            </nav>
            <Link href="/auth/login" className="btn-primary">Login</Link>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-br from-gold-50 to-gold-100 py-20">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-gradient mb-6">
            Crafting Excellence Since 1999
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Aurora Gold has been India's premier jewelry manufacturer and wholesaler, 
            creating exquisite pieces that blend traditional craftsmanship with modern innovation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/shop" className="btn-primary">
              Explore Collection <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link href="/contact" className="btn-outline">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Years of Excellence', value: '25+', icon: Award },
              { label: 'Happy Customers', value: '10,000+', icon: Users },
              { label: 'Jewelry Pieces', value: '50,000+', icon: Gem },
              { label: 'Quality Guarantee', value: '100%', icon: Shield }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-gold-100 to-gold-200 rounded-3xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-gold-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}