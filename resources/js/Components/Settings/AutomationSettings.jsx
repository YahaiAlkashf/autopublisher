import { useState, useEffect } from 'react';
import {
  HiOutlineClock,
  HiOutlineBellAlert,
  HiOutlineKey,
  HiOutlineClipboardDocumentCheck,
  HiOutlineArrowPath,
  HiChevronDown,
  HiOutlineCheck,
} from 'react-icons/hi2';
import { timezoneOptions } from '../../data/settingsData';

export default function AutomationSettings({ setting, onSaveSettings, onRegenerateSecret }) {
  const [timezone, setTimezone] = useState('Africa/Cairo');
  const [notifyOnPublish, setNotifyOnPublish] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (setting) {
      if (setting.timezone) setTimezone(setting.timezone);
      if (typeof setting.notify_on_publish === 'boolean') {
        setNotifyOnPublish(setting.notify_on_publish);
      }
    }
  }, [setting]);

  const handleCopySecret = () => {
    if (setting?.webhook_secret) {
      navigator.clipboard.writeText(setting.webhook_secret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSave = async () => {
    if (!onSaveSettings) return;
    setIsSaving(true);
    try {
      await onSaveSettings({
        timezone,
        notify_on_publish: notifyOnPublish,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
          إعدادات النشر والأتمتة
        </h2>
        <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
          تحديد المنطقة الزمنية للجدولة، مفتاح الربط الخارجي، وتنبيهات النشر
        </p>
      </div>

      <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 p-5 sm:p-6 flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Timezone & Webhook Secret */}
          <div className="flex flex-col gap-5">
            {/* Timezone */}
            <div className="flex flex-col gap-2">
              <label className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
                <HiOutlineClock className="text-emerald-600 dark:text-emerald-400 text-[18px]" />
                <span>المنطقة الزمنية للجدولة</span>
              </label>
              <p className="text-label-md text-light-outline dark:text-dark-outline leading-relaxed">
                تُستخدم لحساب مواعيد النشر المجدولة والدورية بدقة.
              </p>

              <div className="relative w-full">
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full bg-light-surface-container-low dark:bg-dark-surface-container px-3.5 py-2.5 rounded-xl text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/60 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none appearance-none cursor-pointer"
                >
                  {timezoneOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <HiChevronDown className="absolute left-3.5 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline pointer-events-none text-[16px]" />
              </div>
            </div>

            {/* Webhook Secret */}
            <div className="flex flex-col gap-2 p-4 rounded-xl bg-light-surface-container-low/70 dark:bg-dark-surface-container/60 border border-light-outline-variant/50 dark:border-dark-outline-variant/40">
              <div className="flex items-center justify-between gap-2">
                <label className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
                  <HiOutlineKey className="text-emerald-600 dark:text-emerald-400 text-[17px]" />
                  <span>مفتاح الربط الخارجي (Webhook Secret)</span>
                </label>
                {onRegenerateSecret && (
                  <button
                    type="button"
                    onClick={onRegenerateSecret}
                    className="inline-flex items-center gap-1 text-label-md font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <HiOutlineArrowPath className="text-[14px]" />
                    <span>توليد رمز جديد</span>
                  </button>
                )}
              </div>
              <p className="text-label-md text-light-outline dark:text-dark-outline">
                يُستخدم في n8n عند استدعاء مسار المنشورات المستحقة.
              </p>

              <div className="flex items-center gap-2 mt-1">
                <input
                  type="text"
                  readOnly
                  value={setting?.webhook_secret || 'غير متوفر حالياً'}
                  className="w-full px-3 py-2 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-body-sm font-mono text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/50 dark:border-dark-outline-variant/50 focus:outline-none select-all"
                />
                <button
                  type="button"
                  onClick={handleCopySecret}
                  disabled={!setting?.webhook_secret}
                  className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-body-sm transition-colors shrink-0 inline-flex items-center gap-1.5 disabled:opacity-40"
                >
                  <HiOutlineClipboardDocumentCheck className="text-[16px]" />
                  <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="flex flex-col justify-between gap-4 p-4 sm:p-5 rounded-xl bg-light-surface-container-low/70 dark:bg-dark-surface-container/60 border border-light-outline-variant/50 dark:border-dark-outline-variant/40">
            <div className="flex flex-col gap-3">
              <div>
                <span className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
                  <HiOutlineBellAlert className="text-[18px] text-emerald-600 dark:text-emerald-400" />
                  <span>إشعارات النشر</span>
                </span>
                <p className="text-label-md text-light-outline dark:text-dark-outline mt-1 leading-relaxed">
                  التحكم في تنبيهات النظام عند تنفيذ المهام.
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                <div className="flex flex-col gap-0.5">
                  <span className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                    تنبيه عند نشر المنشور
                  </span>
                  <span className="text-label-md text-light-outline dark:text-dark-outline">
                    إرسال تأكيد عند إتمام النشر على المنصات
                  </span>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={notifyOnPublish}
                    onChange={(e) => setNotifyOnPublish(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-light-surface-container-high dark:bg-dark-surface-container-highest rounded-full peer-checked:bg-emerald-600 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full" />
                </label>
              </div>
            </div>

            <div className="pt-2 text-label-md text-light-outline dark:text-dark-outline">
              الحالة الحالية: {notifyOnPublish ? 'الإشعارات مفعّلة' : 'الإشعارات متوقفة'}
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-end pt-4 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40">
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-body-sm transition-colors disabled:opacity-50"
          >
            <HiOutlineCheck className="text-[17px]" />
            <span>{isSaving ? 'جاري الحفظ...' : 'حفظ الإعدادات'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}