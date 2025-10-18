'use client';

import { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { ShoppingCart, Star, Check } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (product.stock === 0 || isAdding) return;
    
    setIsAdding(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 300)); // Simulate async
      addToCart(product);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-200 hover:border-orange-300 h-full">
        <div className="flex items-center gap-4 p-4">
          {/* Image Section - Square on left */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="128px"
            />
          </div>

          {/* Content Section - Right side */}
          <div className="flex-1 min-w-0 flex flex-col justify-between">
            {/* Title */}
            <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1 line-clamp-2 leading-tight">
              {product.name}
            </h3>
            
            {/* Description - Hidden on mobile */}
            <p className="hidden md:block text-xs text-gray-600 mb-2 line-clamp-2 leading-relaxed">
              {product.description}
            </p>

            {/* Category */}
            <p className="text-xs text-gray-500 mb-2">{product.category}</p>

            {/* Price and Button Row */}
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs text-gray-500">MRP</div>
                <div className="text-lg sm:text-xl font-bold text-gray-900">
                  ₹{product.price.toFixed(0)}
                </div>
              </div>
              
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || isAdding}
                className={`px-4 sm:px-6 py-2 rounded-full font-bold text-xs sm:text-sm transition-all whitespace-nowrap flex items-center gap-2 ${
                  product.stock === 0
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : showSuccess
                    ? 'bg-green-600 text-white'
                    : 'bg-blue-900 hover:bg-blue-800 text-white'
                }`}
              >
                {showSuccess ? (
                  <>
                    <Check size={16} />
                    Added!
                  </>
                ) : isAdding ? (
                  'Adding...'
                ) : (
                  'Add Item'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
