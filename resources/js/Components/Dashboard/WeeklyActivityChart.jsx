import { HiOutlineChartBar, HiOutlineLightBulb } from 'react-icons/hi2';

const bars = [
  { day: 'السبت', h1: 65, h2: 30 },
  { day: 'الأحد', h1: 110, h2: 45 },
  { day: 'الاثنين', h1: 135, h2: 50 },
  { day: 'الثلاثاء', h1: 95, h2: 40 },
  { day: 'الأربعاء', h1: 145, h2: 55 },
  { day: 'الخميس', h1: 105, h2: 35 },
  { day: 'الجمعة', h1: 75, h2: 25 },
];

export default function WeeklyActivityChart() {
  return (
    <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-2xl p-space-lg shadow-md border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col space-y-space-lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div>
          <div className="flex items-center gap-2">
            <HiOutlineChartBar className="text-blue-500 text-[22px]" />
            <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
              نشاط النشر وتوزيع المنشورات على مدار الأسبوع
            </h2>
          </div>
          <p className="text-body-sm text-light-outline dark:text-dark-outline mt-1">
            معدل المنشورات المنفذة والمجدولة تلقائياً يومياً عبر مختلف القنوات
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-label-sm">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-blue-600" />
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant font-medium">المنشورات الأساسية</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-amber-500" />
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant font-medium">القصص والتحديثات</span>
          </div>
        </div>
      </div>

      {/* Chart Bars */}
      <div className="w-full h-64 flex items-end justify-between gap-2 sm:gap-space-md px-space-sm pt-space-md">
        {bars.map((b) => (
          <div key={b.day} className="flex-1 flex flex-col items-center justify-end gap-1 h-full">
            <div className="w-full flex items-end justify-center gap-1.5 h-full">
              <div
                className="w-3 sm:w-5 rounded-t-lg bg-blue-600 transition-all duration-500 hover:opacity-85"
                style={{ height: `${(b.h1 / 180) * 100}%` }}
                title={`${b.day}: ${b.h1} منشور أساسي`}
              />
              <div
                className="w-3 sm:w-5 rounded-t-lg bg-amber-500 transition-all duration-500 hover:opacity-85"
                style={{ height: `${(b.h2 / 180) * 100}%` }}
                title={`${b.day}: ${b.h2} قصة وتحديث`}
              />
            </div>
            <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant font-bold mt-2">
              {b.day}
            </span>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-3 bg-light-surface-container dark:bg-dark-surface-container rounded-xl gap-2 border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
        <div className="flex items-center gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant text-body-sm">
          <HiOutlineLightBulb className="text-amber-500 text-[20px] shrink-0" />
          <span>
            تسجل المنصات أعلى تفاعل أسبوعي يومي <strong>الاثنين والأربعاء</strong> في تمام الساعة العاشرة صباحاً و الخامسة مساءً.
          </span>
        </div>
        <span className="text-label-sm text-blue-600 dark:text-blue-400 font-bold shrink-0">دقة الإرسال ٩٩.٩٪</span>
      </div>
    </div>
  );
}
