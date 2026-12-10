import useTheme from '../../hooks/useTheme';
import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi2';
import { BsToggleOn, BsToggleOff } from 'react-icons/bs';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="w-full flex items-center justify-between px-space-md py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-all"
    >
      <div className="flex items-center gap-2">
        {theme === 'dark' ? (
          <HiOutlineMoon className="text-[18px] text-amber-400" />
        ) : (
          <HiOutlineSun className="text-[18px] text-amber-500" />
        )}
        <span className="text-body-sm font-medium">
          {theme === 'dark' ? 'الوضع الليلي' : 'الوضع النهاري'}
        </span>
      </div>
      {theme === 'dark' ? (
        <BsToggleOn className="text-[22px] text-blue-500" />
      ) : (
        <BsToggleOff className="text-[22px] text-light-outline dark:text-dark-outline" />
      )}
    </button>
  );
}
