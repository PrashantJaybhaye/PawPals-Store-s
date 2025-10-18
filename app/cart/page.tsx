'use client';

import { useCart } from '@/contexts/CartContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [removingId, setRemovingId] = useState<string | null>(null);

  const handleRemove = async (id: string) => {
    setRemovingId(id);
    await new Promise(resolve => setTimeout(resolve, 300));
    removeFromCart(id);
    setRemovingId(null);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center bg-white rounded-3xl shadow-xl p-16">
            <ShoppingBag size={80} className="mx-auto text-purple-300 mb-6" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-xl text-gray-600 mb-10">Add some amazing products to get started!</p>
            <Link
              href="/"
              className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg transform hover:scale-105"
            >
              🛍️ Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-10 text-center">
          🛒 Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-6 flex flex-col sm:flex-row gap-6 border border-gray-100"
              >
              <div className="relative w-full sm:w-36 h-36 flex-shrink-0 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>

              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.category}</p>
                  </div>
                  <button
                    onClick={() => handleRemove(item.id)}
                    disabled={removingId === item.id}
                    className="text-red-500 hover:text-red-700 transition-all transform hover:scale-110 bg-red-50 p-2 rounded-lg disabled:opacity-50"
                  >
                    <Trash2 size={20} className={removingId === item.id ? 'animate-spin' : ''} />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-4 bg-gray-50 rounded-xl p-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="bg-white hover:bg-purple-100 rounded-lg p-2 transition-all shadow-sm transform hover:scale-110"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="font-bold text-gray-900 w-10 text-center text-lg">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                      className="bg-white hover:bg-purple-100 rounded-lg p-2 transition-all shadow-sm transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500 mb-1">
                      ${item.price.toFixed(2)} each
                    </div>
                    <div className="text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

            <button
              onClick={clearCart}
              className="text-red-600 hover:text-red-700 font-bold transition-all bg-red-50 hover:bg-red-100 px-6 py-3 rounded-xl"
            >
              🗑️ Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-xl p-8 sticky top-24 border-2 border-purple-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">📋 Order Summary</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-lg text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg text-gray-700">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold">FREE 🎉</span>
                </div>
                <div className="border-t-2 border-purple-200 pt-4 flex justify-between text-2xl font-extrabold">
                  <span className="text-gray-900">Total</span>
                  <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-center py-4 rounded-xl font-bold hover:from-purple-700 hover:to-indigo-700 transition-all mb-4 shadow-lg transform hover:scale-105"
              >
                💳 Proceed to Checkout
              </Link>

              <Link
                href="/"
                className="block w-full bg-white text-gray-700 text-center py-4 rounded-xl font-bold hover:bg-gray-50 transition-all border-2 border-gray-200"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
