import { Link, router, usePage } from '@inertiajs/react';
import ThemeToggle from './ThemeToggle';
import {
  HiOutlineSquares2X2,
  HiOutlineCalendarDays,
  HiOutlineCog6Tooth,
  HiOutlineUsers,
  HiOutlineUser,
  HiArrowRightOnRectangle,
  HiOutlineBars3,
} from 'react-icons/hi2';

export default function Sidebar({
  mobileOpen = false,
  desktopOpen = true,
  onCloseMobile,
  onToggleSidebar,
}) {
  const { url, props } = usePage();
  const user = props?.auth?.user;
  const isAdmin = user?.role === 'admin';

  const navItems = [
    { path: '/dashboard', label: 'لوحة التحكم', icon: HiOutlineSquares2X2 },
    { path: '/scheduling', label: 'الجدولة والمنشورات', icon: HiOutlineCalendarDays },
    { path: '/settings', label: 'المنصات والإعدادات', icon: HiOutlineCog6Tooth },
  ];

  if (isAdmin) {
    navItems.push({
      path: '/admin/users',
      label: 'إدارة المستخدمين',
      icon: HiOutlineUsers,
    });
  }

  const handleLogout = () => {
    router.post('/logout');
  };

  return (
    <aside
      className={`fixed right-0 top-0 h-full w-72 bg-light-surface-container-lowest dark:bg-dark-surface-container-low z-50 flex flex-col justify-between border-l border-light-outline-variant/60 dark:border-dark-outline-variant/50 select-none transition-transform duration-300 shadow-xl lg:shadow-none ${
        mobileOpen ? 'translate-x-0' : 'translate-x-full'
      } ${desktopOpen ? 'lg:translate-x-0' : 'lg:translate-x-full'}`}
    >
      {/* Top */}
      <div className="flex flex-col">
        {/* Brand + Hamburger Close Button */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
          <Link href="/dashboard" onClick={onCloseMobile} className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-body-md shrink-0">
              A
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-body-lg font-bold text-light-on-surface dark:text-dark-on-surface leading-tight truncate">
                AutoPublisher
              </span>
              <span className="text-[11px] text-light-outline dark:text-dark-outline truncate">
                إدارة ونشر المحتوى
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={onToggleSidebar}
            title="إغلاق القائمة الجانبية"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0"
          >
            <HiOutlineBars3 className="text-[22px]" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 p-3 mt-1">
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
                onClick={onCloseMobile}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-body-sm transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white font-semibold'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface font-medium'
                }`}
              >
                <Icon
                  className={`text-[19px] shrink-0 ${
                    isActive ? 'text-white' : 'text-light-outline dark:text-dark-outline'
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom */}
      <div className="flex flex-col p-4 gap-3 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40">
        <ThemeToggle />

        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/40">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <HiOutlineUser className="text-[18px]" />
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                {user?.name || 'حساب المستخدم'}
              </span>
              {isAdmin && (
                <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                  مدير
                </span>
              )}
            </div>
            {user?.email && (
              <span className="text-[11px] text-light-outline dark:text-dark-outline truncate">
                {user.email}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-500/10 text-body-sm font-semibold transition-colors"
        >
          <HiArrowRightOnRectangle className="text-[17px]" />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  );
}
