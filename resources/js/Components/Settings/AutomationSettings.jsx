import { useState, useEffect } from 'react';
import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineClock,
  HiOutlineBellAlert,
  HiOutlineKey,
  HiOutlineClipboardDocumentCheck,
  HiOutlineArrowPath,
  HiChevronDown,
  HiOutlineShieldCheck,
  HiOutlineCheck,
} from 'react-icons/hi2';
import { timezoneOptions } from '../../data/settingsData';

export default function AutomationSettings({ setting, onSaveSettings, onRegenerateSecret }) {
  const [timezone, setTimezone] = useState('Africa/Cairo');
  const [notifyOnPublish, setNotifyOnPublish] = useState(true);
  const [copied, setCopied] = useState(false);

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

  const handleSave = () => {
    onSaveSettings({
      timezone,
      notify_on_publish: notifyOnPublish,
    });
  };

  return (
    <div className="flex flex-col gap-space-md">
      <div className="flex items-center gap-2">
        <HiOutlineAdjustmentsHorizontal className="text-blue-500 text-[24px]" />
        <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
          إعدادات النشر المتقدمة والأتمتة
        </h2>
      </div>

      <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-2xl p-space-lg lg:p-space-xl shadow-md border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col gap-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-xl">
          {/* Timezone and Schedule Config */}
          <div className="flex flex-col gap-space-lg">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center justify-between flex-wrap gap-space-xs">
                <label className="text-body-md font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
                  <HiOutlineClock className="text-blue-500 text-[20px]" />
                  المنطقة الزمنية المعتمدة للجدولة
                </label>
                <span className="text-label-sm text-blue-600 dark:text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded">
                  توقيت معتمد
                </span>
              </div>
              <p className="text-body-sm text-light-outline dark:text-dark-outline mb-space-xs leading-relaxed">
                تُستخدم هذه المنطقة لاحتساب أوقات الإطلاق الدقيقة ومواءمة فترات الذروة والتفاعل عبر المنصات.
              </p>

              <div className="relative w-full">
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full bg-light-surface-container dark:bg-dark-surface-container px-space-md py-3 rounded-xl text-body-sm font-medium border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none cursor-pointer"
                >
                  {timezoneOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <HiChevronDown className="absolute left-3.5 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline pointer-events-none text-[18px]" />
              </div>
            </div>

            {/* Webhook Secret for n8n */}
            <div className="flex flex-col gap-space-xs p-4 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
              <div className="flex items-center justify-between">
                <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
                  <HiOutlineKey className="text-amber-500 text-[18px]" />
                  الرمز السري لربط سير العمل والأتمتة (Webhook Secret)
                </label>
                <button
                  type="button"
                  onClick={onRegenerateSecret}
                  className="flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <HiOutlineArrowPath className="text-[13px]" />
                  <span>توليد رمز جديد</span>
                </button>
              </div>
              <p className="text-[12px] text-light-outline dark:text-dark-outline">
                يُستخدم في n8n وسيرفرات الأتمتة الخارجية لاستدعاء مسار المنشورات المستحقة (Due Posts API).
              </p>
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="text"
                  readOnly
                  value={setting?.webhook_secret || 'جاري توليد الرمز...'}
                  className="w-full px-3 py-2 rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-body-sm font-mono text-light-on-surface dark:text-dark-on-surface focus:outline-none select-all"
                />
                <button
                  type="button"
                  onClick={handleCopySecret}
                  className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-body-sm transition-colors shrink-0 flex items-center gap-1"
                >
                  <HiOutlineClipboardDocumentCheck className="text-[16px]" />
                  <span>{copied ? 'تم النسخ!' : 'نسخ'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Notifications config */}
          <div className="flex flex-col gap-space-md bg-light-surface-container dark:bg-dark-surface-container p-space-lg rounded-2xl border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
            <div>
              <span className="text-body-md font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
                <HiOutlineBellAlert className="text-[20px] text-amber-500" />
                إشعارات وتنبيهات النشر اللحظية
              </span>
              <p className="text-body-sm text-light-outline dark:text-dark-outline mt-1 leading-relaxed">
                تخصيص تنبيهات النظام وإشعارات اكتمال النشر.
              </p>
            </div>

            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between gap-space-md p-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
                <div className="flex flex-col">
                  <span className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                    إشعار فوري عند نشر أي منشور
                  </span>
                  <span className="text-[12px] text-light-outline dark:text-dark-outline">
                    إرسال تأكيد توثيقي عند إتمام النشر على المنصات بنجاح
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={notifyOnPublish}
                    onChange={(e) => setNotifyOnPublish(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 rounded-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full shadow-inner" />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-space-lg rounded-2xl border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
          <div className="flex items-center gap-2 text-light-outline dark:text-dark-outline">
            <HiOutlineShieldCheck className="text-[22px] text-blue-500 shrink-0" />
            <span className="text-body-sm font-medium">
              يتم تشفير وتأمين كافة إعدادات النظام وربط المنصات بأعلى معايير الأمان
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all text-body-sm shadow-md shadow-blue-600/20"
            >
              <HiOutlineCheck className="text-[18px]" />
              <span>حفظ التغييرات</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
