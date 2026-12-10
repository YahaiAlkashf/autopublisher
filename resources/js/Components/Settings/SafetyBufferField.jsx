import { useState } from 'react';
import { HiOutlineShieldCheck } from 'react-icons/hi2';

export default function SafetyBufferField() {
  const [value, setValue] = useState(15);

  return (
    <div className="flex flex-col gap-space-xs">
      <div className="flex items-center justify-between flex-wrap gap-space-xs">
        <label className="text-body-md font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
          <HiOutlineShieldCheck className="text-emerald-500 text-[20px]" />
          الفاصل الزمني الوقائي لأمان الحسابات
        </label>
        <span className="text-body-sm text-emerald-600 dark:text-emerald-400 font-black bg-emerald-500/10 px-3 py-0.5 rounded-full border border-emerald-500/20">
          {value} دقيقة
        </span>
      </div>
      <p className="text-body-sm text-light-outline dark:text-dark-outline mb-space-xs leading-relaxed">
        يحمي حساباتك من الحظر أو تقييد الخوارزميات عبر إدراج فترات زمنية فاصلة ومجدولة تلقائياً بين كل عملية نشر وأخرى.
      </p>

      <div className="flex items-center gap-space-md bg-light-surface-container dark:bg-dark-surface-container p-space-md rounded-xl border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
        <span className="text-label-sm text-light-outline dark:text-dark-outline whitespace-nowrap font-bold">
          ٥ دقائق
        </span>
        <input
          type="range"
          min="5"
          max="60"
          step="5"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full accent-blue-600 cursor-pointer h-2 bg-light-surface-container-high dark:bg-dark-surface-container-high rounded-lg"
        />
        <span className="text-label-sm text-light-outline dark:text-dark-outline whitespace-nowrap font-bold">
          ٦٠ دقيقة
        </span>
      </div>
    </div>
  );
}
