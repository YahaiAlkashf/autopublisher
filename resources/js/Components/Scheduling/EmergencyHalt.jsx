export default function EmergencyHalt({ onHalt }) {
  const handleHaltClick = () => {
    if (confirm('هل أنت متأكد من إيقاف جميع المنشورات النشطة مؤقتاً؟')) {
      if (onHalt) onHalt();
    }
  };

  return (
    <div className="h-full rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-red-500/30 p-5 flex items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
          إيقاف مؤقت لجميع المنشورات
        </span>
        <span className="text-label-md text-light-outline dark:text-dark-outline">
          يوقف كل المنشورات النشطة في طابور الجدولة فوراً دون حذفها.
        </span>
      </div>
      <button
        type="button"
        onClick={handleHaltClick}
        className="px-4 py-2 rounded-lg border border-red-600/40 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white text-body-sm font-semibold transition-colors shrink-0"
      >
        إيقاف الكل
      </button>
    </div>
  );
}