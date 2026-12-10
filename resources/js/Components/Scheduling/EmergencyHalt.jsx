import { HiOutlineExclamationTriangle } from 'react-icons/hi2';

export default function EmergencyHalt({ onHalt }) {
  const handleHaltClick = () => {
    if (confirm('هل أنت متأكد من تجميد جميع المنشورات المجدولة مؤقتاً؟')) {
      if (onHalt) onHalt();
    }
  };

  return (
    <div className="flex items-center justify-between p-space-md rounded-2xl bg-red-500/10 border border-red-500/20 shadow-xs">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
          <HiOutlineExclamationTriangle className="text-[22px]" />
        </div>
        <div className="flex flex-col">
          <span className="text-body-sm font-bold text-red-600 dark:text-red-400">
            إيقاف طوارئ لجميع المنشورات
          </span>
          <span className="text-[11px] text-light-outline dark:text-dark-outline">
            تجميد مؤقت وفوري لطابور الجدولة الآلي
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={handleHaltClick}
        className="px-3.5 py-1.5 rounded-xl bg-red-600 text-white text-body-sm font-bold hover:bg-red-700 transition-colors shadow-sm"
      >
        تجميد الآن
      </button>
    </div>
  );
}
