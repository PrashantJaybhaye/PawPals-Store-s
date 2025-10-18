'use client';

import { Search } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function SearchBar({ searchQuery, onSearchChange }: SearchBarProps) {
  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-orange-400" size={24} />
        <input
          type="text"
          placeholder="Search for your perfect companion..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-16 pr-6 py-5 rounded-2xl border-2 border-white bg-white/95 backdrop-blur-sm shadow-2xl focus:outline-none focus:ring-4 focus:ring-orange-300 focus:border-orange-400 text-gray-800 placeholder-gray-500 text-lg transition-all"
        />
      </div>
    </div>
  );
}
