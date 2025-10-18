'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { ShoppingCart, Star, ArrowLeft, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    loadProduct();
  }, [params.id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const productRef = doc(db, 'products', params.id as string);
      const productSnap = await getDoc(productRef);

      if (productSnap.exists()) {
        setProduct({
          id: productSnap.id,
          ...productSnap.data()
        } as Product);
      } else {
        router.push('/');
      }
    } catch (error) {
      console.error('Error loading product:', error);
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[80vh] bg-gradient-to-br from-amber-50 via-orange-50 to-teal-50">
        <Loader2 className="animate-spin text-orange-600" size={48} />
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-teal-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center text-orange-600 hover:text-orange-700 mb-8 font-bold text-lg transition-colors"
        >
          <ArrowLeft size={24} className="mr-2" />
          Back to Browse Pets
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image Section */}
          <div className="space-y-4">
            <div className="relative h-96 md:h-[500px] lg:h-[600px] bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl overflow-hidden shadow-2xl border-2 border-orange-200">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {product.stock < 10 && product.stock > 0 && (
                <div className="absolute top-6 right-6 bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-3 rounded-full font-bold shadow-xl backdrop-blur-sm">
                  🔥 Only {product.stock} left!
                </div>
              )}
              {product.stock === 0 && (
                <div className="absolute top-6 right-6 bg-gray-700 text-white px-5 py-3 rounded-full font-bold shadow-xl backdrop-blur-sm">
                  ❌ Adopted
                </div>
              )}
              
              {/* Heart overlay */}
              <div className="absolute bottom-6 right-6 w-16 h-16 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl">
                <span className="text-4xl">❤️</span>
              </div>
            </div>

            {/* Additional Info Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-4 text-center border-2 border-teal-200 shadow-lg">
                <div className="text-2xl mb-2">✓</div>
                <div className="text-sm font-bold text-gray-800">Health Checked</div>
              </div>
              <div className="bg-white rounded-2xl p-4 text-center border-2 border-purple-200 shadow-lg">
                <div className="text-2xl mb-2">💉</div>
                <div className="text-sm font-bold text-gray-800">Vaccinated</div>
              </div>
              <div className="bg-white rounded-2xl p-4 text-center border-2 border-blue-200 shadow-lg">
                <div className="text-2xl mb-2">🏠</div>
                <div className="text-sm font-bold text-gray-800">Ready to Go</div>
              </div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl border-2 border-orange-100">
            <div className="inline-block text-sm text-orange-700 font-bold px-4 py-2 bg-orange-100 rounded-full mb-4">
              {product.category}
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
              {product.name}
            </h1>

            {product.rating && (
              <div className="flex items-center mb-6 bg-amber-50 inline-flex px-4 py-2 rounded-full border-2 border-amber-200">
                <Star size={22} className="text-amber-500 fill-amber-500" />
                <span className="ml-2 text-lg font-bold text-gray-800">
                  {product.rating.toFixed(1)} / 5.0
                </span>
              </div>
            )}

            <div className="mb-8 pb-8 border-b-2 border-orange-100">
              <div className="text-sm text-gray-500 mb-2 font-medium">Adoption Fee</div>
              <div className="text-5xl font-extrabold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                ${product.price.toFixed(2)}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">About This Pet</h3>
              <p className="text-gray-700 text-lg leading-relaxed">{product.description}</p>
            </div>

            <div className="mb-8 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 border-2 border-teal-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Availability</h3>
              <p className={`text-lg font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? `✓ ${product.stock} Available for Adoption` : '❌ Already Adopted'}
              </p>
            </div>

            {product.stock > 0 && (
              <div className="mb-8">
                <label className="block text-xl font-bold text-gray-900 mb-4">
                  Select Quantity
                </label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full px-6 py-4 border-2 border-orange-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-300 text-lg font-semibold bg-white"
                >
                  {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => i + 1).map(
                    (num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Pet' : 'Pets'}
                      </option>
                    )
                  )}
                </select>
              </div>
            )}

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full flex items-center justify-center space-x-3 py-5 rounded-2xl font-bold text-xl transition-all transform hover:scale-105 shadow-xl ${
                product.stock === 0
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 hover:from-orange-600 hover:via-orange-700 hover:to-orange-600 text-white shadow-orange-400 hover:shadow-2xl'
              }`}
            >
              <ShoppingCart size={28} />
              <span>{product.stock === 0 ? 'Already Adopted' : `Adopt ${product.name} Now`}</span>
            </button>

            {product.stock > 0 && (
              <p className="text-center text-gray-600 mt-4 text-sm">
                🎉 Free delivery • 30-day support • Lifetime love guaranteed
              </p>
            )}
          </div>
        </div>

        {/* Additional Information Section */}
        <div className="mt-12 bg-white rounded-3xl p-8 lg:p-10 shadow-xl border-2 border-orange-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Adopt {product.name}?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl border-2 border-orange-200">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Premium Care</h3>
              <p className="text-gray-600">All our pets receive the best care and attention before adoption.</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl border-2 border-teal-200">
              <div className="text-5xl mb-4">💝</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Loving Companions</h3>
              <p className="text-gray-600">Each pet is ready to bring joy and love to your family.</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border-2 border-purple-200">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Lifetime Support</h3>
              <p className="text-gray-600">We're here to help you every step of the way on your pet journey.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
