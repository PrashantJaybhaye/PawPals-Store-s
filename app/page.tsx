'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { seedProducts } from '@/lib/seedProducts';
import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchQuery, selectedCategory]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Seed products if needed
      await seedProducts();
      
      // Fetch products from Firestore
      const productsRef = collection(db, 'products');
      const snapshot = await getDocs(productsRef);
      
      const productsData: Product[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Product));
      
      setProducts(productsData);
      // Extract unique categories
      const uniqueCategories = Array.from(
        new Set(productsData.map(p => p.category))
      );
      setCategories(uniqueCategories);
    } catch (error) {
      console.error('Error loading products:', error);
      setError('Failed to load products. Please refresh the page or try again later.');
    } finally {
      setLoading(false);
      if (error) {
        setTimeout(() => setError(null), 5000);
      }
    }
  };

  const filterProducts = () => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(filtered);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-blue-600 mx-auto mb-4" size={64} />
          <p className="text-xl font-semibold text-gray-700">Loading amazing products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-md text-center border-2 border-red-200">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => {
              setError(null);
              loadProducts();
            }}
            className="bg-blue-900 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-800 transition-all shadow-lg transform hover:scale-105"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-blue-900 mb-6 leading-tight">
                Welcome to<br />
                <span className="text-blue-600">PawPals...</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Find the best products for your furry friends!
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center bg-blue-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-800 transition-all shadow-lg transform hover:scale-105"
              >
                SHOP NOW ⚡
              </Link>
            </div>

            {/* Right Image - Animated Dog */}
            <div className="relative flex justify-center items-center">
              <div className="dog">
                <div className="heart heart--1"></div>
                <div className="heart heart--2"></div>
                <div className="heart heart--3"></div>
                <div className="heart heart--4"></div>
                <div className="head">
                  <div className="ear ear--left"></div>
                  <div className="ear ear--right"></div>
                  <div className="nose"></div>
                  <div className="face">
                    <div className="eye eye--left"></div>
                    <div className="eye eye--right"></div>
                    <div className="mouth"></div>
                  </div>
                </div>
                <div className="body">
                  <div className="cheast"></div>
                  <div className="back"></div>
                  <div className="legs">
                    <div className="legs__front legs__front--left"></div>
                    <div className="legs__front legs__front--right"></div>
                    <div className="legs__back legs__back--left"></div>
                    <div className="legs__back legs__back--right"></div>
                  </div>
                  <div className="tail"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🛡️</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Premium Quality</h3>
            <p className="text-gray-600">Carefully selected products meeting the high standards</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🚚</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Free Delivery</h3>
            <p className="text-gray-600">Free shipping on orders over $10</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">⏰</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">24/7 Support</h3>
            <p className="text-gray-600">Expert assistance whenever you need it</p>
          </div>
        </div>

        {/* Featured Collection */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center">Featured Collection</h2>
          <p className="text-center text-gray-600 mb-8">Discover our most sought-after pet products</p>
        </div>

        {/* Products Grid - Limited to 4 products */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-blue-600" size={48} />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {products.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/shop"
            className="inline-flex items-center bg-blue-900 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-800 transition-all"
          >
            View All Products →
          </Link>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gradient-to-br from-teal-50 to-cyan-50 py-20 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Happy Tails 💕</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Stories from our wonderful adopters</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-teal-100">
              <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 mb-6 leading-relaxed">"We adopted Max 6 months ago and he's brought so much joy to our family. The adoption process was smooth and caring!"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center text-2xl">👤</div>
                <div className="ml-4">
                  <p className="font-bold text-gray-800">Sarah Johnson</p>
                  <p className="text-sm text-gray-600">Dog Parent</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-teal-100">
              <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 mb-6 leading-relaxed">"Luna is the perfect addition to our home. Thank you for helping us find our furry soulmate!"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-teal-200 rounded-full flex items-center justify-center text-2xl">👤</div>
                <div className="ml-4">
                  <p className="font-bold text-gray-800">Michael Chen</p>
                  <p className="text-sm text-gray-600">Cat Parent</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-teal-100">
              <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 mb-6 leading-relaxed">"Best decision ever! Our kids absolutely love Buddy. He's become part of the family instantly."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-amber-200 rounded-full flex items-center justify-center text-2xl">👤</div>
                <div className="ml-4">
                  <p className="font-bold text-gray-800">Emily Rodriguez</p>
                  <p className="text-sm text-gray-600">Pet Parent</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-3xl font-bold mb-4 flex items-center">
                <span className="mr-2">🐾</span> PawPals
              </h3>
              <p className="text-blue-200 leading-relaxed">
                Browsing pet care with premium products for your beloved companions.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-blue-200">
                <li><Link href="/" className="hover:text-white transition">Home</Link></li>
                <li><Link href="/about" className="hover:text-white transition">About</Link></li>
                <li><Link href="/shop" className="hover:text-white transition">Shop</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-4">Follow Us</h4>
              <p className="text-blue-200 mb-4">Stay connected on social media</p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
                  <span className="text-xl">f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
                  <span className="text-xl">📷</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
                  <span className="text-xl">𝕏</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
                  <span className="text-xl">📺</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-blue-700 pt-8 text-center">
            <p className="text-blue-200">© 2025 PawPals. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
