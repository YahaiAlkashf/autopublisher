import { platformDistribution } from '../../data/dashboardData';
import { HiOutlineChartPie } from 'react-icons/hi2';

export default function PlatformDistribution({ platformAccounts = [] }) {
  const connectedCount = platformAccounts.filter((a) => a.is_connected).length;

  return (
    <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-2xl p-space-lg shadow-md border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col justify-between space-y-space-md">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HiOutlineChartPie className="text-blue-500 text-[22px]" />
            <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
              توزيع المنصات
            </h2>
          </div>
          <span className="text-label-sm px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold">
            {connectedCount > 0 ? `${connectedCount} قنوات متصلة` : '٥ قنوات مدعومة'}
          </span>
        </div>
        <p className="text-body-sm text-light-outline dark:text-dark-outline mt-1">
          نسبة توزيع المحتوى وقنوات النشر المعتمدة
        </p>
      </div>

      {/* Donut graphic */}
      <div className="relative flex items-center justify-center my-space-md">
        <svg className="w-44 h-44 transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" fill="transparent" r="38" stroke="#1c2b3c" strokeWidth="12" />
          <circle cx="50" cy="50" fill="transparent" r="38" stroke="#2563eb" strokeDasharray="86 238.76" strokeDashoffset="0" strokeWidth="12" />
          <circle cx="50" cy="50" fill="transparent" r="38" stroke="#db2777" strokeDasharray="64.5 238.76" strokeDashoffset="-86" strokeWidth="12" />
          <circle cx="50" cy="50" fill="transparent" r="38" stroke="#0ea5e9" strokeDasharray="43 238.76" strokeDashoffset="-150.5" strokeWidth="12" />
          <circle cx="50" cy="50" fill="transparent" r="38" stroke="#10b981" strokeDasharray="26.2 238.76" strokeDashoffset="-193.5" strokeWidth="12" />
          <circle cx="50" cy="50" fill="transparent" r="38" stroke="#ef4444" strokeDasharray="19 238.76" strokeDashoffset="-219.7" strokeWidth="12" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-headline-md font-black leading-tight text-light-on-surface dark:text-dark-on-surface">
            ١٠٠٪
          </span>
          <span className="text-label-sm text-light-outline dark:text-dark-outline font-medium">
            تغطية القنوات
          </span>
        </div>
      </div>

      {/* List */}
      <div className="space-y-2">
        {platformDistribution.map((p) => {
          return (
            <div
              key={p.name}
              className="flex items-center justify-between text-body-sm p-1.5 rounded-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${p.color}`} />
                <span className="text-light-on-surface dark:text-dark-on-surface font-semibold">
                  {p.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-light-outline dark:text-dark-outline font-medium">
                  {p.count} منشور
                </span>
                <span className="font-bold text-light-on-surface dark:text-dark-on-surface">
                  {p.percent}٪
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
