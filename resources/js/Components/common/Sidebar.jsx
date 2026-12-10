import { Link, router, usePage } from '@inertiajs/react';
import ThemeToggle from './ThemeToggle';
import {
  HiOutlineSquares2X2,
  HiOutlineCalendarDays,
  HiOutlineCog6Tooth,
  HiOutlineUsers,
  HiSparkles,
  HiOutlineUser,
  HiArrowRightOnRectangle,
} from 'react-icons/hi2';

export default function Sidebar() {
  const { url, props } = usePage();
  const user = props?.auth?.user;
  const isAdmin = user?.role === 'admin';

  const navItems = [
    { path: '/dashboard', label: 'لوحة التحكم الرئيسية', icon: HiOutlineSquares2X2 },
    { path: '/scheduling', label: 'الجدولة وإدارة المحتوى', icon: HiOutlineCalendarDays },
    { path: '/settings', label: 'المنصات وإعدادات النظام', icon: HiOutlineCog6Tooth },
  ];

  if (isAdmin) {
    navItems.push({
      path: '/admin/users',
      label: 'إدارة المستخدمين (المدير)',
      icon: HiOutlineUsers,
    });
  }

  const handleLogout = () => {
    router.post('/logout');
  };

  return (
    <aside className="fixed right-0 top-0 h-full w-72 bg-light-surface-container-low dark:bg-dark-surface-container-low z-50 flex flex-col justify-between shadow-xl border-l border-light-outline-variant/30 dark:border-dark-outline-variant/30 select-none">
      {/* Top */}
      <div className="flex flex-col">
        {/* Logo */}
        <div className="h-20 px-space-md flex items-center justify-between bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <HiSparkles className="text-[22px]" />
            </div>
            <div className="flex flex-col">
              <span className="text-headline-sm text-light-on-surface dark:text-dark-on-surface tracking-tight font-extrabold">
                AutoPublisher
              </span>
              <span className="text-label-sm text-light-outline dark:text-dark-outline font-medium">
                الأتمتة والنشر الذكي
              </span>
            </div>
          </Link>
        </div>

        {/* Menu label */}
        <div className="px-space-md pt-space-md pb-space-xs">
          <span className="text-[11px] text-light-outline dark:text-dark-outline uppercase tracking-wider font-bold block">
            القائمة الرئيسية
          </span>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1.5 px-space-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              url === item.path ||
              (item.path === '/dashboard' && url === '/') ||
              (item.path !== '/' && url.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-space-md py-2.5 rounded-xl transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/20'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface font-medium'
                }`}
              >
                <Icon className={`text-[20px] ${isActive ? 'text-white' : 'text-light-outline dark:text-dark-outline'}`} />
                <span className="text-body-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom */}
      <div className="flex flex-col p-space-md gap-3 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20">
        <ThemeToggle />

        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow">
            <HiOutlineUser className="text-[20px]" />
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <span className="text-body-sm text-light-on-surface dark:text-dark-on-surface font-bold truncate">
                {user?.name || 'مدير الحساب'}
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] leading-tight bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold shrink-0">
                {isAdmin ? 'مدير' : 'نشط'}
              </span>
            </div>
            <span className="text-[11px] text-light-outline dark:text-dark-outline truncate">
              {user?.email || 'إدارة ونشر المحتوى الرقمي'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 text-body-sm font-bold transition-colors"
        >
          <HiArrowRightOnRectangle className="text-[18px]" />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  );
}
