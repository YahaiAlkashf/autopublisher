import { useState } from 'react';
import { platformsData } from '../../data/schedulingData';

export default function PlatformsSelector() {
  const [selected, setSelected] = useState(platformsData.map((p) => p.id));
  const allSelected = selected.length === platformsData.length;

  const toggle = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleAll = () => {
    setSelected(allSelected ? [] : platformsData.map((p) => p.id));
  };

  return (
    <div className="flex flex-col gap-space-sm bg-light-surface-container/70 dark:bg-dark-surface-container/70 p-space-md rounded-xl">
      <div className="flex items-center justify-between flex-wrap gap-space-xs">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-secondary text-[20px]">share</span>
          <span className="text-label-lg font-semibold">منصات النشر المعتمدة</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-medium">
            {selected.length} منصات مختارة
          </span>
        </div>
        <label className="flex items-center gap-2 cursor-pointer text-label-sm text-tertiary">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={toggleAll}
            className="w-4 h-4 rounded accent-secondary cursor-pointer"
          />
          <span>تحديد كل المنصات</span>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-sm">
        {platformsData.map((platform) => {
          const isChecked = selected.includes(platform.id);
          return (
            <label
              key={platform.id}
              className={`flex flex-col items-center justify-center p-space-sm rounded-xl cursor-pointer transition-all shadow-sm relative group border ${
                isChecked
                  ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high border-secondary/40'
                  : 'bg-light-surface-container dark:bg-dark-surface-container border-transparent hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
              }`}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggle(platform.id)}
                className="absolute top-2 right-2 w-4 h-4 rounded accent-secondary cursor-pointer"
              />
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-1"
                style={{ backgroundColor: `${platform.color}33`, color: platform.color }}
              >
                <span className="material-symbols-outlined text-[22px]">public</span>
              </div>
              <span className="text-label-md font-semibold">{platform.name}</span>
              <span className="text-label-sm text-light-outline dark:text-dark-outline truncate max-w-full">
                {platform.sub}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}