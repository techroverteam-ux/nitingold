'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, CreditCard, Truck, Shield, CheckCircle, Smartphone, Banknote, QrCode } from 'lucide-react'

export default function CheckoutPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'card'
  })

  const cartItems = [
    { id: 1, name: '22K Royal Gold Necklace', price: 85000, quantity: 1 },
    { id: 2, name: 'Platinum Diamond Ring', price: 125000, quantity: 2 }
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.03
  const shipping = 0
  const total = subtotal + tax + shipping

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      // Process payment
      setStep(4)
    }
  }

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, desc: 'Visa, Mastercard, RuPay', popular: true, fee: '2.5%', secure: true },
    { id: 'upi', name: 'UPI Payment', icon: Smartphone, desc: 'PhonePe, GPay, Paytm', popular: true, fee: 'Free', secure: true },
    { id: 'netbanking', name: 'Net Banking', icon: Banknote, desc: 'All major banks supported', fee: '₹15', secure: true },
    { id: 'wallet', name: 'Digital Wallet', icon: QrCode, desc: 'Paytm, Amazon Pay', fee: '1.5%', secure: true },
    { id: 'cod', name: 'Cash on Delivery', icon: Truck, desc: 'Pay when you receive', fee: '₹50', secure: false }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/cart" className="flex items-center text-gray-600 hover:text-yellow-600">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Cart
            </Link>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-gray-900">Secure Checkout</h1>
            <div className="w-32"></div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        {step === 4 ? (
          // Order Success
          <div className="max-w-2xl mx-auto text-center">
            <div className="card">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Payment Successful!
              </h2>
              <p className="text-gray-600 mb-6">
                Your order #ORD-2024-001 has been confirmed and payment processed successfully.
              </p>
              <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">
                <p className="text-green-700 font-semibold">Transaction ID: TXN-{Date.now()}</p>
                <p className="text-green-600">Amount Paid: ₹{total.toLocaleString()}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard" className="btn-primary">
                  Track Order
                </Link>
                <Link href="/shop" className="btn-outline">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <div className="card">
                {/* Progress Steps */}
                <div className="flex items-center justify-between mb-8">
                  {[
                    { num: 1, label: 'Shipping' },
                    { num: 2, label: 'Payment' },
                    { num: 3, label: 'Review' }
                  ].map((stepItem, index) => (
                    <div key={stepItem.num} className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        step >= stepItem.num ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {stepItem.num}
                      </div>
                      <span className={`ml-3 font-medium hidden sm:block ${
                        step >= stepItem.num ? 'text-yellow-600' : 'text-gray-500'
                      }`}>
                        {stepItem.label}
                      </span>
                      {index < 2 && <div className="w-8 sm:w-16 h-0.5 bg-gray-200 mx-4"></div>}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit}>
                  {step === 1 && (
                    <div>
                      <h3 className="font-semibold text-xl mb-6">Shipping Information</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Pincode</label>
                          <input
                            type="text"
                            name="pincode"
                            value={formData.pincode}
                            onChange={handleInputChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                          <select
                            name="state"
                            value={formData.state}
                            onChange={handleInputChange}
                            className="input-field"
                            required
                          >
                            <option value="">Select State</option>
                            <option value="Maharashtra">Maharashtra</option>
                            <option value="Gujarat">Gujarat</option>
                            <option value="Delhi">Delhi</option>
                            <option value="Karnataka">Karnataka</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h3 className="font-semibold text-xl mb-6">Choose Payment Method</h3>
                      <div className="space-y-4">
                        {paymentMethods.map((method) => (
                          <div 
                            key={method.id}
                            className={`relative p-4 border-2 rounded-2xl cursor-pointer transition-all ${
                              formData.paymentMethod === method.id 
                                ? 'border-yellow-500 bg-yellow-50' 
                                : 'border-gray-200 hover:border-yellow-300'
                            }`}
                            onClick={() => setFormData({...formData, paymentMethod: method.id})}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <input
                                  type="radio"
                                  name="paymentMethod"
                                  value={method.id}
                                  checked={formData.paymentMethod === method.id}
                                  onChange={handleInputChange}
                                  className="mr-4 text-yellow-500"
                                />
                                <method.icon className="w-6 h-6 mr-3 text-yellow-600" />
                                <div className="flex-1">
                                  <div className="flex items-center">
                                    <span className="font-semibold">{method.name}</span>
                                    {method.popular && (
                                      <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                                        Popular
                                      </span>
                                    )}
                                    {method.secure && (
                                      <Shield className="w-4 h-4 ml-2 text-blue-500" />
                                    )}
                                  </div>
                                  <p className="text-sm text-gray-600">{method.desc}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className={`text-sm font-medium ${
                                  method.fee === 'Free' ? 'text-green-600' : 'text-gray-600'
                                }`}>
                                  {method.fee}
                                </span>
                              </div>
                            </div>
                            
                            {formData.paymentMethod === method.id && method.id === 'upi' && (
                              <div className="mt-4 pt-4 border-t border-yellow-200">
                                <p className="text-sm font-medium mb-3">Choose UPI App:</p>
                                <div className="grid grid-cols-3 gap-3">
                                  {['PhonePe', 'GPay', 'Paytm'].map((app) => (
                                    <button key={app} type="button" className="p-3 border border-gray-200 rounded-xl hover:border-yellow-300 transition-colors text-center">
                                      <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mx-auto mb-2 flex items-center justify-center">
                                        <span className="text-xs font-bold text-blue-600">{app[0]}</span>
                                      </div>
                                      <span className="text-xs font-medium">{app}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            {formData.paymentMethod === method.id && method.id === 'card' && (
                              <div className="mt-4 pt-4 border-t border-yellow-200 space-y-4">
                                <p className="text-sm font-medium mb-3">Enter Card Details:</p>
                                <div className="grid grid-cols-2 gap-4">
                                  <input type="text" placeholder="1234 5678 9012 3456" className="input-field text-sm" maxLength={19} />
                                  <input type="text" placeholder="MM/YY" className="input-field text-sm" maxLength={5} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <input type="text" placeholder="Cardholder Name" className="input-field text-sm" />
                                  <input type="password" placeholder="CVV" className="input-field text-sm" maxLength={4} />
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Payment Gateway Info */}
                      <div className="mt-6 space-y-4">
                        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl">
                          <div className="flex items-center">
                            <Shield className="w-5 h-5 text-blue-600 mr-2" />
                            <span className="font-semibold text-blue-800">Aurora Gold Secure Payment</span>
                          </div>
                          <p className="text-blue-700 text-sm mt-1">
                            Your payment is secured with 256-bit SSL encryption. We support all major payment gateways.
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-center">
                            <CheckCircle className="w-5 h-5 text-green-600 mx-auto mb-1" />
                            <span className="text-sm font-medium text-green-700">PCI Compliant</span>
                          </div>
                          <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-center">
                            <Shield className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                            <span className="text-sm font-medium text-purple-700">Bank Grade Security</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <h3 className="font-semibold text-xl mb-6">Review Your Order</h3>
                      
                      {/* Order Items */}
                      <div className="space-y-4 mb-6">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                            <div>
                              <h4 className="font-medium">{item.name}</h4>
                              <p className="text-gray-600">Qty: {item.quantity}</p>
                            </div>
                            <span className="font-bold">₹{(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Shipping Address */}
                      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-2xl mb-6">
                        <h4 className="font-semibold mb-2">Shipping Address</h4>
                        <p>{formData.name}</p>
                        <p>{formData.address}</p>
                        <p>{formData.city}, {formData.state} - {formData.pincode}</p>
                        <p>{formData.phone}</p>
                      </div>

                      {/* Payment Method */}
                      <div className="bg-green-50 border border-green-200 p-4 rounded-2xl">
                        <h4 className="font-semibold mb-2">Payment Method</h4>
                        <p className="capitalize">{paymentMethods.find(m => m.id === formData.paymentMethod)?.name}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row justify-between mt-8 gap-4">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="btn-outline"
                      >
                        Previous
                      </button>
                    )}
                    <button type="submit" className="btn-primary ml-auto">
                      {step === 3 ? 'Complete Payment' : 'Continue'}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="card sticky top-8">
                <h3 className="font-semibold text-xl mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">GST (3%)</span>
                    <span className="font-medium">₹{tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  <hr className="border-gray-200" />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-yellow-600">₹{total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Shield className="w-4 h-4 mr-2 text-green-500" />
                    <span>SSL Secured Payment</span>
                  </div>
                  <div className="flex items-center">
                    <Truck className="w-4 h-4 mr-2 text-blue-500" />
                    <span>Free Shipping & Returns</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-purple-500" />
                    <span>Authenticity Guaranteed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}