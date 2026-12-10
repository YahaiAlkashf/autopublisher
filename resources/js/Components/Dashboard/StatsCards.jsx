import {
  HiOutlinePaperAirplane,
  HiOutlineClock,
  HiOutlineMegaphone,
  HiOutlineShare,
  HiArrowTrendingUp,
} from 'react-icons/hi2';

export default function StatsCards({ stats = {} }) {
  const cards = [
    {
      id: 1,
      label: 'إجمالي المنشورات',
      value: stats?.total_posts ?? 0,
      unit: 'منشور',
      icon: HiOutlinePaperAirplane,
      iconColor: 'text-blue-500',
      iconBg: 'bg-blue-500/10 dark:bg-blue-500/20',
      trend: '+18% هذا الشهر',
      footer: 'نشر تلقائي عبر القنوات',
    },
    {
      id: 2,
      label: 'المنشورات المجدولة',
      value: stats?.active_posts ?? 0,
      unit: 'بانتظار البث',
      icon: HiOutlineClock,
      iconColor: 'text-amber-500',
      iconBg: 'bg-amber-500/10 dark:bg-amber-500/20',
      trend: 'في طابور الأتمتة',
      footer: 'مجدول تلقائياً',
    },
    {
      id: 3,
      label: 'المنشورات المكتملة',
      value: stats?.published_posts ?? 0,
      unit: 'منشور ناجح',
      icon: HiOutlineMegaphone,
      iconColor: 'text-indigo-500',
      iconBg: 'bg-indigo-500/10 dark:bg-indigo-500/20',
      trend: 'تم البث والتفاعل',
      footer: 'مكتمل بنجاح',
    },
    {
      id: 4,
      label: 'القنوات المتصلة',
      value: `${stats?.connected_accounts ?? 0}/5`,
      unit: 'منصات نشطة',
      icon: HiOutlineShare,
      iconColor: 'text-emerald-500',
      iconBg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
      trend: 'جاهزية الربط',
      footer: 'فيسبوك • إنستجرام • تليجرام',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">
      {cards.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.id}
            className="relative overflow-hidden rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low p-space-lg shadow-md hover:shadow-xl transition-all duration-300 group border border-light-outline-variant/30 dark:border-dark-outline-variant/30"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-body-sm text-light-outline dark:text-dark-outline font-semibold block">
                  {stat.label}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-[2.25rem] leading-none font-black text-light-on-surface dark:text-dark-on-surface">
                    {stat.value}
                  </span>
                  <span className="text-label-sm text-light-outline dark:text-dark-outline font-medium">
                    {stat.unit}
                  </span>
                </div>
              </div>
              <div
                className={`w-12 h-12 rounded-2xl ${stat.iconBg} ${stat.iconColor} flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm`}
              >
                <Icon className="text-[24px]" />
              </div>
            </div>
            <div className="mt-space-md pt-space-xs border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-label-md font-bold text-emerald-600 dark:text-emerald-400">
                <HiArrowTrendingUp className="text-[16px]" />
                <span>{stat.trend}</span>
              </div>
              <span className="text-[11px] text-light-outline dark:text-dark-outline truncate max-w-[130px]">
                {stat.footer}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
