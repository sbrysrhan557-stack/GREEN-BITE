import { FiSearch } from 'react-icons/fi';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, onResetFilters }) {
  if (!products.length) {
    return (
      <div className="bg-white rounded-2xl border border-[#174D35]/15 p-10 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-[#E6F0EC] text-[#174D35] flex items-center justify-center mx-auto text-xl">
          <FiSearch />
        </div>
        <h3 className="text-lg font-extrabold text-[#202820]">لا توجد أصناف مطابقة لبحثك</h3>
        <p className="text-sm text-[#777D75] max-w-md mx-auto">
          جرّب البحث بكلمة أخرى أو اختر تصنيفاً مختلفاً من القائمة.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-bold bg-[#174D35] text-white hover:bg-[#0F3725] transition-colors cursor-pointer"
          >
            عرض كل الأصناف
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}