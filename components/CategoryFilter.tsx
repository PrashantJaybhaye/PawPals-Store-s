'use client';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      <button
        onClick={() => onCategoryChange('All')}
        className={`px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-105 shadow-lg ${
          selectedCategory === 'All'
            ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-xl shadow-orange-300'
            : 'bg-white text-gray-700 hover:bg-orange-50 border-2 border-orange-200'
        }`}
      >
        🐾 All Pets
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-105 shadow-lg ${
            selectedCategory === category
              ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-xl shadow-orange-300'
              : 'bg-white text-gray-700 hover:bg-orange-50 border-2 border-orange-200'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
