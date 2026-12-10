import { weeklyDistributionData } from '../../data/schedulingData';
import { HiOutlineChartBar } from 'react-icons/hi2';

export default function WeeklyDistribution() {
  return (
    <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low p-space-md rounded-2xl border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-md flex flex-col gap-space-sm">
      <div className="flex items-center justify-between">
        <span className="text-body-sm font-bold flex items-center gap-2 text-light-on-surface dark:text-dark-on-surface">
          <HiOutlineChartBar className="text-blue-500 text-[18px]" />
          <span>توزيع النشر خلال أيام الأسبوع</span>
        </span>
        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400">
          18 منشور / أسبوعياً
        </span>
      </div>
      <div className="w-full flex items-end justify-between gap-1.5 h-16 pt-3 px-1">
        {weeklyDistributionData.map((item) => (
          <div key={item.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
            <div
              className={`w-full rounded-t-lg transition-all ${item.color} ${item.highlight ? 'ring-2 ring-amber-400' : ''}`}
              style={{ height: `${item.height}%` }}
              title={`${item.day}: ${item.height}%`}
            />
            <span
              className={`text-[11px] ${
                item.highlight
                  ? 'text-amber-500 font-black'
                  : 'text-light-outline dark:text-dark-outline font-medium'
              }`}
            >
              {item.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
