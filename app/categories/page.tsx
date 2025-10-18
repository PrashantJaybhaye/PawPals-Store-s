'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product } from '@/types';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<{ name: string; count: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const productsCollection = collection(db, 'products');
      const productsSnapshot = await getDocs(productsCollection);
      const productsList = productsSnapshot.docs.map(doc => doc.data()) as Product[];

      const categoryMap = new Map<string, number>();
      productsList.forEach(product => {
        const count = categoryMap.get(product.category) || 0;
        categoryMap.set(product.category, count + 1);
      });

      const categoriesArray = Array.from(categoryMap.entries()).map(([name, count]) => ({
        name,
        count
      }));

      setCategories(categoriesArray);
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[80vh] bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Browse Categories</h1>
          <p className="text-xl text-gray-600">Explore our wide range of pet product categories</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/shop?category=${encodeURIComponent(category.name)}`}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-blue-100 hover:border-blue-400 transform hover:scale-105"
            >
              <div className="text-center">
                <div className="text-6xl mb-4">
                  {category.name === 'Dog Food' && '🐕'}
                  {category.name === 'Cat Food' && '🐈'}
                  {category.name === 'Bird Food' && '🦜'}
                  {category.name === 'Fish Food' && '🐠'}
                  {!['Dog Food', 'Cat Food', 'Bird Food', 'Fish Food'].includes(category.name) && '🐾'}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-gray-600">{category.count} Product{category.count !== 1 ? 's' : ''}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
