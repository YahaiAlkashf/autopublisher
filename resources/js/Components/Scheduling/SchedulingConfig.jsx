import { frequencyOptions } from '../../data/schedulingData';

export default function SchedulingConfig({ mode }) {
  return (
    <div className="bg-light-surface-container dark:bg-dark-surface-container p-space-md rounded-xl flex flex-col gap-space-md mt-1">
      {mode === 'recurring' && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-tertiary text-[20px]">update</span>
            <div>
              <span className="text-label-lg font-semibold block">معدل التكرار التلقائي:</span>
              <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                يعاد بث المنشور مع تغيير خفيف للوسوم لمنع التكرار المزعج
              </span>
            </div>
          </div>
          <div className="w-full sm:w-60">
            <select className="w-full bg-light-surface-container-high dark:bg-dark-surface-container-high px-space-md py-space-xs rounded-lg text-label-lg focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer">
              {frequencyOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-space-xs">
        <div className="flex flex-col gap-1">
          <label className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[15px]">today</span>
            <span>تاريخ بدء النشر</span>
          </label>
          <input
            type="date"
            defaultValue="2025-03-25"
            className="w-full bg-light-surface-container-high dark:bg-dark-surface-container-high px-space-md py-space-xs rounded-lg text-label-lg focus:outline-none focus:ring-1 focus:ring-secondary"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[15px]">schedule</span>
            <span>توقيت النشر المفضل</span>
          </label>
          <input
            type="time"
            defaultValue="16:30"
            className="w-full bg-light-surface-container-high dark:bg-dark-surface-container-high px-space-md py-space-xs rounded-lg text-label-lg focus:outline-none focus:ring-1 focus:ring-secondary"
          />
        </div>
      </div>
    </div>
  );
}