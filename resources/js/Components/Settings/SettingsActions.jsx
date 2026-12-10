import { HiOutlineShieldCheck, HiOutlineCheck } from 'react-icons/hi2';

export default function SettingsActions() {
  const handleSave = () => {
    alert('تم حفظ وتطبيق كافة إعدادات النظام وتفضيلات المنصات بنجاح.');
  };

  const handleReset = () => {
    if (confirm('هل ترغب في استعادة الإعدادات الافتراضية للنظام؟')) {
      alert('تمت استعادة الإعدادات الافتراضية.');
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-space-lg rounded-2xl border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
      <div className="flex items-center gap-2 text-light-outline dark:text-dark-outline">
        <HiOutlineShieldCheck className="text-[22px] text-blue-500 shrink-0" />
        <span className="text-body-sm font-medium">
          يتم تشفير وتأمين كافة مفاتيح الربط والرموز البرمجية (API Tokens) بأعلى معايير الحماية
        </span>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <button
          type="button"
          onClick={handleReset}
          className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-bold transition-colors text-body-sm"
        >
          استعادة الافتراضي
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all text-body-sm shadow-md shadow-blue-600/20"
        >
          <HiOutlineCheck className="text-[18px]" />
          <span>حفظ التغييرات</span>
        </button>
      </div>
    </div>
  );
}
