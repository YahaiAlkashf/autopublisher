import { useState, useEffect } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiPlus,
  HiOutlineUser,
  HiOutlineBars3,
} from 'react-icons/hi2';

const timezoneLabels = {
  'Africa/Cairo': 'توقيت مصر',
  'Asia/Kabul': 'توقيت أفغانستان',
  'Asia/Riyadh': 'توقيت السعودية',
  'Asia/Dubai': 'توقيت الإمارات',
  'Asia/Kuwait': 'توقيت الكويت',
  'Asia/Amman': 'توقيت الأردن',
  'Asia/Baghdad': 'توقيت العراق',
  'Africa/Casablanca': 'توقيت المغرب',
  'Europe/Istanbul': 'توقيت تركيا',
  'Europe/London': 'توقيت لندن',
  UTC: 'UTC',
};

export default function Header({ desktopOpen = true, onToggleSidebar }) {
  const { url, props } = usePage();
  const userTimezone = props?.auth?.timezone || 'Africa/Cairo';
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = new Intl.DateTimeFormat('ar-EG', {
    timeZone: userTimezone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const formattedTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: userTimezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const tzLabel = timezoneLabels[userTimezone] || userTimezone;

  const handleAddPostClick = () => {
    if (url.startsWith('/scheduling')) {
      window.dispatchEvent(new CustomEvent('open-create-post-modal'));
    } else {
      router.visit('/scheduling?create=true');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 h-16 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur-md z-30 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/50 transition-all duration-300 ${
        desktopOpen ? 'lg:right-72' : 'lg:right-0'
      }`}
    >
      <div className="h-full w-full px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
        {/* Right side: Menu Toggle + Date/Time */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            title="فتح / إغلاق القائمة"
            className={`w-9 h-9 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0 ${
              desktopOpen ? 'lg:hidden' : 'flex'
            }`}
          >
            <HiOutlineBars3 className="text-[20px]" />
          </button>

          <div className="hidden xl:flex items-center gap-1.5 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <HiOutlineCalendarDays className="text-emerald-600 dark:text-emerald-400 text-[17px]" />
            <span>{formattedDate}</span>
          </div>

          <span className="hidden xl:inline text-light-outline-variant dark:text-dark-outline-variant">|</span>

          <Link
            href="/settings"
            title="تغيير المنطقة الزمنية من الإعدادات"
            className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:border-emerald-500/50 transition-colors text-label-md truncate"
          >
            <HiOutlineClock className="text-emerald-600 dark:text-emerald-400 text-[15px] shrink-0" />
            <span
              className="font-mono font-bold text-light-on-surface dark:text-dark-on-surface text-xs sm:text-sm"
              dir="ltr"
            >
              {formattedTime}
            </span>
            <span className="hidden sm:inline text-[11px] text-light-outline dark:text-dark-outline truncate">
              ({tzLabel})
            </span>
          </Link>
        </div>

        {/* Left side: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleAddPostClick}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-body-sm font-semibold transition-colors"
          >
            <HiPlus className="text-[17px]" />
            <span className="hidden xs:inline sm:inline">منشور جديد</span>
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
