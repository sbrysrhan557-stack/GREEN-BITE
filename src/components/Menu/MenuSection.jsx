import { useMemo, useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import CategoryFilter from './CategoryFilter';
import ProductGrid from './ProductGrid';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const matchesName = product.name.toLowerCase().includes(normalizedQuery);
      const matchesDesc = product.description.toLowerCase().includes(normalizedQuery);
      return matchesName || matchesDesc;
    });
  }, [selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <section id="menu" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* رأس القسم والبحث */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#174D35]/15 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <span className="inline-block px-3 py-1 rounded-lg bg-[#E6F0EC] text-[#174D35] text-xs font-extrabold">
              قائمة الطعام الكاملة
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#202820] mt-2">
              اختر وجبتك المفضلة
            </h2>
            <p className="text-sm sm:text-base text-[#777D75] mt-1">
              تشكيلة طازجة من البرجر، البيتزا، الساندوتشات، الدجاج، المقبلات، الحلويات والمشروبات.
            </p>
          </div>

          {/* مربع البحث */}
          <div className="relative w-full md:w-85">
            <FiSearch className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#174D35] text-base pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن وجبة أو مكون..."
              aria-label="ابحث في قائمة الطعام"
              className="w-full pr-10 pl-9 py-3 rounded-xl bg-[#F7F5EC] border border-[#174D35]/20 text-sm text-[#202820] placeholder:text-[#777D75] focus:outline-none focus:bg-white focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#777D75] hover:text-[#202820] p-1 cursor-pointer"
              >
                <FiX />
              </button>
            )}
          </div>
        </div>

        {/* تبويبات التصنيفات */}
        <CategoryFilter
          categories={CATEGORIES}
          activeCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* عداد النتائج */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-[#777D75]">
          <span>
            يتم عرض <strong className="text-[#174D35]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'صنف' : 'أصناف'}
          </span>
          {(selectedCategory !== 'all' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-bold text-[#174D35] hover:underline cursor-pointer"
            >
              إعادة ضبط الفلاتر
            </button>
          )}
        </div>

        {/* شبكة المنتجات */}
        <ProductGrid
          products={filteredProducts}
          onResetFilters={handleResetFilters}
        />
      </div>
    </section>
  );
}