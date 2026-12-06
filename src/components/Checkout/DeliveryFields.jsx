export default function DeliveryFields({ formData, errors, onChange }) {
  return (
    <div className="space-y-3.5">
      <div>
        <label htmlFor="area" className="block text-xs font-extrabold text-[#202820] mb-1">
          المدينة / المنطقة <span className="text-red-600">*</span>
        </label>
        <input
          id="area"
          name="area"
          type="text"
          value={formData.area}
          onChange={onChange}
          placeholder="مثال: مدينة نصر، المعادي، وسط البلد"
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#174D35]/20 text-sm text-[#202820] focus:outline-none focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
        />
        {errors.area && (
          <p className="mt-1 text-xs font-bold text-red-600">{errors.area}</p>
        )}
      </div>

      <div>
        <label htmlFor="street" className="block text-xs font-extrabold text-[#202820] mb-1">
          اسم الشارع <span className="text-red-600">*</span>
        </label>
        <input
          id="street"
          name="street"
          type="text"
          value={formData.street}
          onChange={onChange}
          placeholder="اكتب اسم الشارع بوضوح"
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#174D35]/20 text-sm text-[#202820] focus:outline-none focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
        />
        {errors.street && (
          <p className="mt-1 text-xs font-bold text-red-600">{errors.street}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="building" className="block text-xs font-extrabold text-[#202820] mb-1">
            رقم العمارة / المبنى <span className="text-red-600">*</span>
          </label>
          <input
            id="building"
            name="building"
            type="text"
            value={formData.building}
            onChange={onChange}
            placeholder="مثال: عمارة 12"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#174D35]/20 text-sm text-[#202820] focus:outline-none focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
          />
          {errors.building && (
            <p className="mt-1 text-xs font-bold text-red-600">{errors.building}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="floorApartment"
            className="block text-xs font-extrabold text-[#202820] mb-1"
          >
            الدور / الشقة (اختياري)
          </label>
          <input
            id="floorApartment"
            name="floorApartment"
            type="text"
            value={formData.floorApartment}
            onChange={onChange}
            placeholder="مثال: الدور 4، شقة 8"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#174D35]/20 text-sm text-[#202820] focus:outline-none focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="deliveryInstructions"
          className="block text-xs font-extrabold text-[#202820] mb-1"
        >
          تعليمات إضافية للتوصيل (اختياري)
        </label>
        <textarea
          id="deliveryInstructions"
          name="deliveryInstructions"
          rows="2"
          value={formData.deliveryInstructions}
          onChange={onChange}
          placeholder="علامة مميزة أو ملاحظات للطيار..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#174D35]/20 text-sm text-[#202820] focus:outline-none focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
        />
      </div>
    </div>
  );
}