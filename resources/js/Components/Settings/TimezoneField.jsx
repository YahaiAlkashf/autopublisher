import { timezoneOptions } from '../../data/settingsData';
import { HiOutlineClock, HiChevronDown } from 'react-icons/hi2';

export default function TimezoneField() {
  return (
    <div className="flex flex-col gap-space-xs">
      <div className="flex items-center justify-between flex-wrap gap-space-xs">
        <label className="text-body-md font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
          <HiOutlineClock className="text-blue-500 text-[20px]" />
          المنطقة الزمنية المعتمدة للجدولة
        </label>
        <span className="text-label-sm text-blue-600 dark:text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded">
          توقيت معتمد
        </span>
      </div>
      <p className="text-body-sm text-light-outline dark:text-dark-outline mb-space-xs leading-relaxed">
        تُستخدم هذه المنطقة لاحتساب أوقات الإطلاق الدقيقة ومواءمة فترات الذروة والتفاعل عبر المنصات.
      </p>

      <div className="relative w-full">
        <select className="w-full bg-light-surface-container dark:bg-dark-surface-container px-space-md py-3 rounded-xl text-body-sm font-medium border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none cursor-pointer">
          {timezoneOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <HiChevronDown className="absolute left-3.5 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline pointer-events-none text-[18px]" />
      </div>
    </div>
  );
}
