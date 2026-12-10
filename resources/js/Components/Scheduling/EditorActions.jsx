export default function EditorActions() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-sm">
      <button
        type="button"
        className="w-full sm:w-auto px-space-lg py-space-xs rounded-xl bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high flex items-center justify-center gap-space-xs text-label-lg transition-colors"
      >
        <span className="material-symbols-outlined text-[18px]">visibility</span>
        <span>معاينة المنشور قبل النشر</span>
      </button>
      <button
        type="button"
        className="w-full sm:w-auto px-space-xl py-space-md rounded-xl bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary flex items-center justify-center gap-space-sm text-label-lg font-bold shadow-lg transition-all"
      >
        <span className="material-symbols-outlined text-[20px]">task_alt</span>
        <span>تأكيد وحفظ الجدولة الذكية</span>
      </button>
    </div>
  );
}