import { Link, router, usePage } from '@inertiajs/react';
import {
  HiOutlineMagnifyingGlass,
  HiOutlineCalendarDays,
  HiPlusCircle,
  HiOutlineBell,
  HiOutlineUser,
} from 'react-icons/hi2';

export default function Header() {
  const { url } = usePage();

  const handleAddPostClick = () => {
    if (url.startsWith('/scheduling')) {
      window.dispatchEvent(new CustomEvent('open-create-post-modal'));
    } else {
      router.visit('/scheduling?create=true');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-72 h-20 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-xl shadow-sm z-40 border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20">
      <div className="h-20 w-full px-space-lg flex items-center justify-between gap-space-md">
        {/* Search */}
        <div className="relative w-80 lg:w-96">
          <HiOutlineMagnifyingGlass className="absolute right-3.5 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline text-[18px]" />
          <input
            type="text"
            placeholder="بحث سريع في المنشورات، المنصات، والجدولة..."
            className="w-full pl-4 pr-10 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container placeholder:text-light-outline dark:placeholder:text-dark-outline text-body-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border border-transparent focus:border-blue-500"
          />
        </div>

        {/* Right side */}
        <div className="flex items-center gap-space-md">
          <div className="hidden xl:flex items-center gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant text-label-md bg-light-surface-container dark:bg-dark-surface-container px-space-md py-2 rounded-xl border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
            <HiOutlineCalendarDays className="text-blue-500 text-[18px]" />
            <span className="font-medium">٢٤ مارس ٢٠٢٥ م</span>
          </div>

          <button
            type="button"
            onClick={handleAddPostClick}
            className="flex items-center gap-2 px-space-md py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all text-body-sm font-bold shadow-md shadow-blue-600/20 active:scale-95"
          >
            <HiPlusCircle className="text-[20px]" />
            <span>إضافة منشور جديد</span>
          </button>

          <div className="relative">
            <button
              type="button"
              className="w-10 h-10 rounded-xl bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
              title="الإشعارات"
            >
              <HiOutlineBell className="text-[20px]" />
            </button>
            <span className="absolute 1 top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-light-surface dark:ring-dark-surface" />
          </div>

          <Link
            href="/settings"
            className="w-10 h-10 rounded-xl bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface transition-colors"
            title="الملف الشخصي والإعدادات"
          >
            <HiOutlineUser className="text-[20px]" />
          </Link>
        </div>
      </div>
    </header>
  );
}
