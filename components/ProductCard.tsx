'use client';

import { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { ShoppingCart, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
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
                disabled={product.stock === 0}
                className={`px-4 sm:px-6 py-2 rounded-full font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
                  product.stock === 0
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-blue-900 hover:bg-blue-800 text-white'
                }`}
              >
                Add Item
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
