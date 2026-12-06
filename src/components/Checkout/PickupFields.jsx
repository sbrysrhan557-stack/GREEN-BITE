export default function PickupFields({ formData, onChange }) {
  return (
    <div className="space-y-3.5">
      <div>
        <label htmlFor="pickupTime" className="block text-xs font-extrabold text-[#202820] mb-1">
          وقت الاستلام المفضّل (اختياري)
        </label>
        <input
          id="pickupTime"
          name="pickupTime"
          type="text"
          value={formData.pickupTime}
          onChange={onChange}
          placeholder="مثال: خلال 20 دقيقة أو الساعة 8:30 مساءً"
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#174D35]/20 text-sm text-[#202820] focus:outline-none focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
        />
      </div>

      <div>
        <label htmlFor="pickupNotes" className="block text-xs font-extrabold text-[#202820] mb-1">
          ملاحظات إضافية للطلب (اختياري)
        </label>
        <textarea
          id="pickupNotes"
          name="pickupNotes"
          rows="2"
          value={formData.pickupNotes}
          onChange={onChange}
          placeholder="أي ملاحظات خاصة بتجهيز الطلب..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#174D35]/20 text-sm text-[#202820] focus:outline-none focus:border-[#174D35] focus:ring-2 focus:ring-[#174D35]/20"
        />
      </div>
    </div>
  );
}