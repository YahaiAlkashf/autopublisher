import {
  HiOutlinePaperAirplane,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineShare,
} from 'react-icons/hi2';

const platformNames = {
  facebook: 'فيسبوك',
  instagram: 'إنستجرام',
  telegram: 'تليجرام',
  whatsapp: 'واتساب',
  youtube: 'يوتيوب',
};

export default function StatsCards({ stats = {}, platformAccounts = [] }) {
  const totalPosts = Number(stats?.total_posts ?? 0);
  const activePosts = Number(stats?.active_posts ?? 0);
  const publishedPosts = Number(stats?.published_posts ?? 0);

  const connectedList = platformAccounts.filter((a) => a.is_connected);
  const connectedCount = stats?.connected_accounts ?? connectedList.length;

  const completionRate =
    totalPosts > 0 ? Math.round((publishedPosts / totalPosts) * 100) : 0;

  const connectedNames =
    connectedList.length > 0
      ? connectedList.map((a) => platformNames[a.platform] || a.platform).join(' • ')
      : 'لا توجد قنوات متصلة بعد';

  const cards = [
    {
      id: 'total',
      label: 'إجمالي المنشورات',
      value: totalPosts,
      sub: totalPosts > 0 ? `${activePosts} نشط و ${publishedPosts} مكتمل` : 'لم تُضف منشورات بعد',
      icon: HiOutlinePaperAirplane,
      iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      valueColor: 'text-light-on-surface dark:text-dark-on-surface',
    },
    {
      id: 'active',
      label: 'قيد الجدولة والتشغيل',
      value: activePosts,
      sub: activePosts > 0 ? 'بانتظار موعد النشر' : 'لا توجد منشورات في الطابور',
      icon: HiOutlineClock,
      iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      valueColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      id: 'published',
      label: 'منشورات مكتملة',
      value: publishedPosts,
      sub: totalPosts > 0 ? `نسبة الإنجاز ${completionRate}%` : 'لا توجد منشورات منشورة',
      icon: HiOutlineCheckCircle,
      iconBg: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
      valueColor: 'text-sky-600 dark:text-sky-400',
    },
    {
      id: 'accounts',
      label: 'القنوات المتصلة',
      value: `${connectedCount} / 5`,
      sub: connectedNames,
      icon: HiOutlineShare,
      iconBg: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      valueColor: 'text-emerald-600 dark:text-emerald-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="p-4 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 flex flex-col justify-between gap-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-label-md text-light-outline dark:text-dark-outline">
                  {card.label}
                </span>
                <span className={`text-headline-md font-bold tabular-nums ${card.valueColor}`}>
                  {card.value}
                </span>
              </div>
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
              >
                <Icon className="text-[22px]" />
              </div>
            </div>
            <div className="pt-2.5 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/30">
              <span className="text-[12px] text-light-outline dark:text-dark-outline block truncate">
                {card.sub}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}