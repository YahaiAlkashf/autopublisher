import { useState } from 'react';

const modes = [
  {
    id: 'now',
    icon: 'bolt',
    title: 'نشر فوري',
    desc: 'البث المباشر خلال 60 ثانية لجميع المنصات المحددة',
    colorScheme: 'secondary',
  },
  {
    id: 'once',
    icon: 'event',
    title: 'جدولة لمرة واحدة',
    desc: 'تحديد توقيت زمني دقيق وتاريخ قادم محدد',
    colorScheme: 'tertiary',
  },
  {
    id: 'recurring',
    icon: 'autorenew',
    title: 'إعادة نشر دورية',
    desc: 'تدوير أوتوماتيكي مستمر لزيادة التفاعل والحضور',
    colorScheme: 'tertiary',
  },
];

export default function SchedulingMode({ mode, setMode }) {
  return (
    <div className="flex flex-col gap-space-sm">
      <label className="text-label-lg font-semibold flex items-center gap-1.5">
        <span className="material-symbols-outlined text-tertiary text-[20px]">calendar_clock</span>
        <span>نمط الجدولة ومسار الأتمتة</span>
      </label>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm">
        {modes.map((m) => {
          const isActive = mode === m.id;
          return (
            <label
              key={m.id}
              className={`relative flex flex-col p-space-md rounded-xl cursor-pointer transition-all border ${
                isActive
                  ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high border-tertiary/40 shadow-md'
                  : 'bg-light-surface-container dark:bg-dark-surface-container border-transparent hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
              }`}
            >
              <div className="flex items-center justify-between mb-space-xs">
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    m.colorScheme === 'tertiary'
                      ? 'bg-tertiary-container text-tertiary'
                      : 'bg-secondary-container/60 text-secondary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{m.icon}</span>
                </span>
                <input
                  type="radio"
                  name="publish_mode"
                  value={m.id}
                  checked={isActive}
                  onChange={() => setMode(m.id)}
                  className="w-4 h-4 accent-secondary cursor-pointer"
                />
              </div>
              <span className="text-label-lg font-bold">{m.title}</span>
              <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {m.desc}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}