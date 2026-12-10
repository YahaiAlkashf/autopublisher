import { useState } from 'react';
import { notificationTogglesData } from '../../data/settingsData';
import NotificationToggle from './NotificationToggle';
import { HiOutlineBellAlert } from 'react-icons/hi2';

export default function NotificationSettings() {
  const [toggles, setToggles] = useState(
    Object.fromEntries(notificationTogglesData.map((n) => [n.id, n.defaultChecked]))
  );

  const handleChange = (id, val) => setToggles((prev) => ({ ...prev, [id]: val }));

  return (
    <div className="flex flex-col gap-space-md bg-light-surface-container dark:bg-dark-surface-container p-space-lg rounded-2xl border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
      <div>
        <span className="text-body-md font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
          <HiOutlineBellAlert className="text-[20px] text-amber-500" />
          إشعارات النشر والمتابعة اللحظية
        </span>
        <p className="text-body-sm text-light-outline dark:text-dark-outline mt-1 leading-relaxed">
          تخصيص التنبيهات المباشرة لفريق إدارة المحتوى الرقمي.
        </p>
      </div>

      <div className="flex flex-col gap-space-sm">
        {notificationTogglesData.map((n) => (
          <NotificationToggle
            key={n.id}
            title={n.title}
            description={n.description}
            checked={toggles[n.id]}
            onChange={(val) => handleChange(n.id, val)}
          />
        ))}
      </div>
    </div>
  );
}
