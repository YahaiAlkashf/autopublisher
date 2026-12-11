import { Link, router, usePage } from '@inertiajs/react';
import {
  HiOutlineCalendarDays,
  HiPlus,
  HiOutlineUser,
} from 'react-icons/hi2';

export default function Header() {
  const { url } = usePage();

  const formattedDate = new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const handleAddPostClick = () => {
    if (url.startsWith('/scheduling')) {
      window.dispatchEvent(new CustomEvent('open-create-post-modal'));
    } else {
      router.visit('/scheduling?create=true');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-72 h-16 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur-md z-40 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/50">
      <div className="h-full w-full px-6 flex items-center justify-between gap-4">
        {/* Current Date */}
        <div className="hidden md:flex items-center gap-2 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <HiOutlineCalendarDays className="text-emerald-600 dark:text-emerald-400 text-[17px]" />
          <span>{formattedDate}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5 mr-auto">
          <button
            type="button"
            onClick={handleAddPostClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-body-sm font-semibold transition-colors"
          >
            <HiPlus className="text-[17px]" />
            <span>منشور جديد</span>
          </button>

          <Link
            href="/settings"
            className="w-9 h-9 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
            title="الإعدادات"
          >
            <HiOutlineUser className="text-[18px]" />
          </Link>
        </div>
      </div>
    </header>
  );
}