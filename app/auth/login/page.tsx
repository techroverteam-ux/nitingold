'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, Sparkles, Shield, Users } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      
      const data = await res.json()
      
      if (res.ok) {
        router.push('/dashboard')
      } else {
        setError(data.error || 'Login failed')
      }
    } catch (error) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const demoAccounts = [
    { role: 'Admin', email: 'admin@auroragold.com', password: 'admin123', icon: Shield, color: 'red' },
    { role: 'Manager', email: 'manager@auroragold.com', password: 'manager123', icon: Users, color: 'blue' },
    { role: 'Sales', email: 'sales@auroragold.com', password: 'sales123', icon: Users, color: 'green' },
  ]

  const fillDemo = (email: string, password: string) => {
    setEmail(email)
    setPassword(password)
  }

  return (
    <div className="min-h-screen hero-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Branding */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start space-x-3 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-3xl flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="font-display text-4xl font-bold text-gradient">Aurora Gold</h1>
              <p className="text-gray-600 font-medium">ERP Management System</p>
            </div>
          </div>
          
          <h2 className="font-display text-5xl font-bold text-charcoal-900 mb-6 leading-tight">
            Welcome Back to Your
            <span className="block text-gradient">Business Hub</span>
          </h2>
          
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Access your comprehensive jewelry business management system with advanced analytics, 
            inventory control, and customer relationship tools.
          </p>

          {/* Demo Accounts */}
          <div className="space-y-3">
            <p className="font-semibold text-gray-800 mb-4">Quick Demo Access:</p>
            {demoAccounts.map((account) => (
              <button
                key={account.role}
                onClick={() => fillDemo(account.email, account.password)}
                className={`w-full lg:w-auto flex items-center space-x-3 px-6 py-3 bg-white border-2 border-${account.color}-200 hover:border-${account.color}-300 rounded-2xl transition-all duration-300 hover:shadow-lg`}
              >
                <account.icon className={`w-5 h-5 text-${account.color}-600`} />
                <div className="text-left">
                  <p className="font-medium text-gray-900">{account.role} Access</p>
                  <p className="text-sm text-gray-600">{account.email}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="card max-w-md mx-auto w-full">
          <div className="text-center mb-8">
            <h3 className="font-display text-3xl font-bold text-charcoal-900 mb-2">
              Sign In
            </h3>
            <p className="text-gray-600">Access your ERP dashboard</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pr-14"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2 text-gold-500 focus:ring-gold-500" />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <Link href="#" className="text-sm text-gold-600 hover:text-gold-700 font-medium">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Need an account?{' '}
              <Link href="/auth/register" className="text-gold-600 hover:text-gold-700 font-medium">
                Contact Administrator
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}