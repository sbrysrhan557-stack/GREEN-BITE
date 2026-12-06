export default function CategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
}) {
  return (
    <div
      role="tablist"
      aria-label="تصنيفات القائمة"
      className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.id;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category.id)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174D35] ${
              isActive
                ? 'bg-[#174D35] text-[#E7C94A] shadow-sm ring-2 ring-[#174D35]/20'
                : 'bg-white text-[#202820] border border-[#174D35]/15 hover:border-[#174D35] hover:bg-[#E6F0EC]/60'
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}