export default function NotificationToggle({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-space-md p-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
      <div className="flex flex-col">
        <span className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface">{title}</span>
        <span className="text-[12px] text-light-outline dark:text-dark-outline">{description}</span>
      </div>
      <label className="relative inline-flex items-center cursor-pointer shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 rounded-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full shadow-inner" />
      </label>
    </div>
  );
}
