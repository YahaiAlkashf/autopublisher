import { useState, useEffect } from 'react';
import {
  HiXMark,
  HiOutlineCheck,
  HiOutlineKey,
  HiOutlineIdentification,
  HiOutlineHashtag,
} from 'react-icons/hi2';
import { FaFacebook, FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';

const platformIconMap = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  telegram: FaTelegram,
  whatsapp: FaWhatsapp,
  youtube: FaYoutube,
};

const platformFieldsConfig = {
  facebook: [
    {
      key: 'page_id',
      label: 'معرّف صفحة الفيسبوك (Page ID)',
      placeholder: 'مثال: 109283746512345',
      type: 'text',
      required: true,
      icon: 'hashtag',
    },
    {
      key: 'access_token',
      label: 'توكن الوصول للصفحة (Page Access Token)',
      placeholder: 'EAAxxxx...',
      type: 'password',
      required: true,
      icon: 'key',
    },
  ],
  instagram: [
    {
      key: 'ig_user_id',
      label: 'معرّف حساب إنستجرام التجاري (IG User ID)',
      placeholder: 'مثال: 17841400000000000',
      type: 'text',
      required: true,
      icon: 'hashtag',
    },
    {
      key: 'access_token',
      label: 'توكن الوصول (Meta Graph Access Token)',
      placeholder: 'EAAxxxx...',
      type: 'password',
      required: true,
      icon: 'key',
    },
  ],
  telegram: [
    {
      key: 'bot_token',
      label: 'توكن البوت (Bot Token من @BotFather)',
      placeholder: '123456789:ABCdefGHIjklMNOpqrsTUVwxyz',
      type: 'password',
      required: true,
      icon: 'key',
    },
    {
      key: 'chat_id',
      label: 'معرّف القناة أو المجموعة (Chat ID / @username)',
      placeholder: 'مثال: @my_channel أو -1001234567890',
      type: 'text',
      required: true,
      icon: 'hashtag',
    },
  ],
  youtube: [
    {
      key: 'client_id',
      label: 'معرّف العميل (Google Client ID)',
      placeholder: '123456789-xxxx.apps.googleusercontent.com',
      type: 'text',
      required: true,
      icon: 'hashtag',
    },
    {
      key: 'client_secret',
      label: 'السر الخاص بالعميل (Google Client Secret)',
      placeholder: 'GOCSPX-xxxxxxxxxxxx',
      type: 'password',
      required: true,
      icon: 'key',
    },
    {
      key: 'refresh_token',
      label: 'رمز التجديد الدائم (Refresh Token)',
      placeholder: '1//04xxxxxxxxxxxxxxx',
      type: 'password',
      required: true,
      icon: 'key',
    },
    {
      key: 'access_token',
      label: 'توكن الوصول الحالي (Access Token - اختياري)',
      placeholder: 'ya29.a0AfH6SMC... (يتجدد تلقائياً)',
      type: 'password',
      required: false,
      icon: 'key',
    },
    {
      key: 'channel_id',
      label: 'معرّف القناة (Channel ID - اختياري)',
      placeholder: 'مثال: UCxxxxxxxxxxxxxxxxxxxxxx',
      type: 'text',
      required: false,
      icon: 'hashtag',
    },
  ],
};

export default function ConnectPlatformModal({ isOpen, platform, account, onClose, onSave }) {
  const [accountName, setAccountName] = useState('');
  const [credentials, setCredentials] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && platform) {
      setAccountName(account?.account_name || '');
      const existingCreds = account?.credentials || {};
      const fields = platformFieldsConfig[platform.id] || [];
      const initial = {};
      fields.forEach((f) => {
        initial[f.key] = existingCreds[f.key] || '';
      });
      setCredentials(initial);
      setIsSubmitting(false);
    }
  }, [isOpen, platform, account]);

  if (!isOpen || !platform) return null;

  const IconComponent = platformIconMap[platform.id] || FaFacebook;
  const fields = platformFieldsConfig[platform.id] || [];

  const handleFieldChange = (key, value) => {
    setCredentials((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!accountName.trim()) {
      alert('يرجى كتابة اسم الحساب للعرض.');
      return;
    }

    for (const f of fields) {
      if (f.required && !String(credentials[f.key] || '').trim()) {
        alert(`يرجى إدخال ${f.label}`);
        return;
      }
    }

    setIsSubmitting(true);
    onSave({
      platform: platform.id,
      account_name: accountName.trim(),
      credentials,
      is_connected: true,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="relative w-full max-w-lg rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shadow-2xl border border-light-outline-variant/30 dark:border-dark-outline-variant/30 z-10 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-space-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm"
              style={{ backgroundColor: `${platform.color}20`, color: platform.color }}
            >
              <IconComponent className="text-[22px]" />
            </div>
            <div>
              <h3 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                {account?.is_connected ? `تعديل اتصال ${platform.name}` : `ربط منصة ${platform.name}`}
              </h3>
              <p className="text-[12px] text-light-outline dark:text-dark-outline">
                أدخل بيانات الربط الرسمية (API Credentials) ليتم النشر تلقائياً
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center text-light-outline dark:text-dark-outline hover:text-light-on-surface transition-colors"
          >
            <HiXMark className="text-[20px]" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-space-lg space-y-space-md">
          <div className="space-y-1">
            <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-1.5">
              <HiOutlineIdentification className="text-blue-500 text-[18px]" />
              <span>اسم الحساب / القناة للعرض</span>
              <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              placeholder="مثال: صفحتنا الرسمية أو قناة الأخبار"
              className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {fields.map((field) => (
            <div key={field.key} className="space-y-1">
              <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-1.5">
                {field.icon === 'key' ? (
                  <HiOutlineKey className="text-amber-500 text-[18px]" />
                ) : (
                  <HiOutlineHashtag className="text-blue-500 text-[18px]" />
                )}
                <span>{field.label}</span>
                {field.required && <span className="text-red-500">*</span>}
              </label>
              <input
                type={field.type}
                required={field.required}
                value={credentials[field.key] || ''}
                onChange={(e) => handleFieldChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
              />
            </div>
          ))}

          <span className="text-[11px] text-light-outline dark:text-dark-outline block">
            يتم تشفير وتأمين كافة التوكنات والمفاتيح تلقائياً داخل قاعدة البيانات.
          </span>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-bold text-body-sm transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-body-sm shadow-md shadow-blue-600/20 transition-all disabled:opacity-50"
            >
              <HiOutlineCheck className="text-[18px]" />
              <span>{isSubmitting ? 'جاري الحفظ...' : 'تأكيد وحفظ الربط'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
