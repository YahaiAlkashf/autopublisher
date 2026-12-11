import { useState, useEffect, useRef } from 'react';
import {
  HiXMark,
  HiOutlinePhoto,
  HiOutlineCheck,
  HiOutlineTag,
  HiOutlineLink,
} from 'react-icons/hi2';
import { FaFacebook, FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';
import { platformsData } from '../../data/schedulingData';

const platformIconMap = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  telegram: FaTelegram,
  whatsapp: FaWhatsapp,
  youtube: FaYoutube,
};

export default function CreatePostModal({
  isOpen,
  onClose,
  onSubmit,
  editingPost = null,
  isSubmitting = false,
}) {
  const [content, setContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState(['facebook', 'instagram', 'telegram']);
  const [scheduleType, setScheduleType] = useState('now');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [repeatIntervalMinutes, setRepeatIntervalMinutes] = useState(1440);
  const [mediaFile, setMediaFile] = useState(null);
  const [mediaPreview, setMediaPreview] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';

      const now = new Date();
      now.setHours(now.getHours() + 1);
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      const hh = String(now.getHours()).padStart(2, '0');
      const min = String(now.getMinutes()).padStart(2, '0');

      if (editingPost) {
        setContent(editingPost.content || '');
        setSelectedPlatforms(editingPost.platforms || ['facebook']);
        setScheduleType(editingPost.schedule_type || 'now');
        setRepeatIntervalMinutes(editingPost.repeat_interval_minutes || 1440);
        if (editingPost.next_run_at) {
          const parts = editingPost.next_run_at.split(' ');
          setDate(parts[0] || `${yyyy}-${mm}-${dd}`);
          setTime(parts[1] ? parts[1].slice(0, 5) : `${hh}:${min}`);
        } else {
          setDate(`${yyyy}-${mm}-${dd}`);
          setTime(`${hh}:${min}`);
        }
        setMediaPreview(editingPost.media_url || null);
        setMediaFile(null);
      } else {
        setContent('');
        setSelectedPlatforms(['facebook', 'instagram', 'telegram']);
        setScheduleType('now');
        setDate(`${yyyy}-${mm}-${dd}`);
        setTime(`${hh}:${min}`);
        setRepeatIntervalMinutes(1440);
        setMediaFile(null);
        setMediaPreview(null);
      }
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, editingPost]);

  if (!isOpen) return null;

  const togglePlatform = (id) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const selectAllPlatforms = () => {
    if (selectedPlatforms.length === platformsData.length) {
      setSelectedPlatforms([]);
    } else {
      setSelectedPlatforms(platformsData.map((p) => p.id));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setMediaFile(file);
      const url = URL.createObjectURL(file);
      setMediaPreview(url);
    }
  };

  const handleRemoveMedia = () => {
    setMediaFile(null);
    setMediaPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) {
      alert('يرجى إدخال محتوى المنشور أولاً.');
      return;
    }
    if (selectedPlatforms.length === 0) {
      alert('يرجى اختيار منصة واحدة على الأقل.');
      return;
    }

    const formData = new FormData();
    formData.append('content', content.trim());
    selectedPlatforms.forEach((p) => formData.append('platforms[]', p));
    formData.append('schedule_type', scheduleType);

    if (scheduleType === 'recurring') {
      formData.append('repeat_interval_minutes', repeatIntervalMinutes);
    }

    if (scheduleType === 'once' || scheduleType === 'recurring') {
      const nextRunAt = `${date} ${time}:00`;
      formData.append('next_run_at', nextRunAt);
    }

    if (mediaFile) {
      formData.append('media', mediaFile);
    }

    onSubmit(formData, !!editingPost);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />

      <div className="relative w-full max-w-2xl rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 z-10 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
          <div>
            <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
              {editingPost ? 'تعديل المنشور' : 'منشور جديد'}
            </h2>
            <p className="text-label-md text-light-outline dark:text-dark-outline mt-0.5">
              أضف المحتوى واختر المنصات وموعد النشر
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-light-outline dark:text-dark-outline hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
          >
            <HiXMark className="text-[20px]" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Content */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                نص المنشور <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-light-outline dark:text-dark-outline tabular-nums">
                {content.length} حرف
              </span>
            </div>

            <div className="rounded-xl border border-light-outline-variant/60 dark:border-dark-outline-variant/50 bg-light-surface-container-low/50 dark:bg-dark-surface-container overflow-hidden focus-within:border-emerald-500">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                required
                placeholder="اكتب نص المنشور هنا..."
                className="w-full bg-transparent px-4 py-3 placeholder:text-light-outline dark:placeholder:text-dark-outline text-body-sm focus:outline-none resize-y min-h-[120px] leading-relaxed"
              />
              <div className="flex items-center gap-2 px-3 py-2 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-low/60">
                <button
                  type="button"
                  onClick={() => setContent((prev) => prev + ' #')}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                >
                  <HiOutlineTag className="text-[14px]" />
                  <span>هاشتاق</span>
                </button>
                <button
                  type="button"
                  onClick={() => setContent((prev) => prev + ' https://')}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                >
                  <HiOutlineLink className="text-[14px]" />
                  <span>رابط</span>
                </button>
              </div>
            </div>
          </div>

          {/* Media Attachment */}
          <div className="space-y-1.5">
            <label className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface block">
              صورة أو فيديو (اختياري)
            </label>
            <div className="p-3.5 rounded-xl border border-dashed border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low/40 dark:bg-dark-surface-container/40 flex flex-col sm:flex-row items-center justify-between gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,video/mp4,video/quicktime"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex items-center gap-3 min-w-0">
                {mediaPreview ? (
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-black/20 border border-light-outline-variant/40 shrink-0">
                    {mediaFile?.type?.startsWith('video/') || editingPost?.media_type === 'video' ? (
                      <video src={mediaPreview} className="w-full h-full object-cover" />
                    ) : (
                      <img src={mediaPreview} alt="المرفق" className="w-full h-full object-cover" />
                    )}
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-light-surface-container dark:bg-dark-surface-container text-light-outline dark:text-dark-outline flex items-center justify-center shrink-0">
                    <HiOutlinePhoto className="text-[20px]" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface truncate">
                    {mediaFile ? mediaFile.name : editingPost?.media_path ? 'مرفق محفوظ' : 'اختر ملفاً من جهازك'}
                  </p>
                  <span className="text-[11px] text-light-outline dark:text-dark-outline">
                    JPG, PNG, WebP, MP4 — حد أقصى 200MB
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-label-md font-semibold transition-colors"
                >
                  {mediaPreview ? 'تغيير' : 'اختيار ملف'}
                </button>
                {mediaPreview && (
                  <button
                    type="button"
                    onClick={handleRemoveMedia}
                    className="px-2.5 py-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-500/10 text-label-md font-semibold"
                  >
                    حذف
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Platforms */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                المنصات
              </label>
              <button
                type="button"
                onClick={selectAllPlatforms}
                className="text-label-md text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
              >
                {selectedPlatforms.length === platformsData.length ? 'إلغاء الكل' : 'تحديد الكل'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {platformsData.map((platform) => {
                const Icon = platformIconMap[platform.id] || FaFacebook;
                const isSelected = selectedPlatforms.includes(platform.id);
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => togglePlatform(platform.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-body-sm font-medium transition-colors ${
                      isSelected
                        ? 'bg-emerald-500/10 border-emerald-600 dark:border-emerald-500 text-light-on-surface dark:text-dark-on-surface'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant/50 dark:border-dark-outline-variant/40 text-light-outline dark:text-dark-outline hover:text-light-on-surface'
                    }`}
                  >
                    <Icon className="text-[16px]" style={{ color: platform.color }} />
                    <span>{platform.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scheduling Mode */}
          <div className="space-y-3 pt-2 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            <label className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface block">
              توقيت النشر
            </label>

            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'now', title: 'نشر الآن' },
                { id: 'once', title: 'جدولة لمرة' },
                { id: 'recurring', title: 'دوري متكرر' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setScheduleType(m.id)}
                  className={`py-2 px-3 rounded-xl border text-body-sm font-semibold transition-colors ${
                    scheduleType === m.id
                      ? 'bg-emerald-500/10 border-emerald-600 dark:border-emerald-500 text-emerald-700 dark:text-emerald-400'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant/50 dark:border-dark-outline-variant/40 text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  {m.title}
                </button>
              ))}
            </div>

            {scheduleType !== 'now' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                <div>
                  <label className="text-[11px] font-semibold text-light-outline dark:text-dark-outline block mb-1">
                    التاريخ
                  </label>
                  <input
                    type="date"
                    value={date}
                    required
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-body-sm border border-light-outline-variant/50 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-light-outline dark:text-dark-outline block mb-1">
                    الوقت
                  </label>
                  <input
                    type="time"
                    value={time}
                    required
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-body-sm border border-light-outline-variant/50 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                {scheduleType === 'recurring' && (
                  <div>
                    <label className="text-[11px] font-semibold text-light-outline dark:text-dark-outline block mb-1">
                      التكرار
                    </label>
                    <select
                      value={repeatIntervalMinutes}
                      onChange={(e) => setRepeatIntervalMinutes(Number(e.target.value))}
                      className="w-full px-3 py-1.5 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-body-sm border border-light-outline-variant/50 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none cursor-pointer"
                    >
                      <option value={60}>كل ساعة</option>
                      <option value={120}>كل ساعتين</option>
                      <option value={360}>كل 6 ساعات</option>
                      <option value={1440}>يومياً</option>
                      <option value={10080}>أسبوعياً</option>
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl text-body-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-body-sm transition-colors disabled:opacity-50"
            >
              <HiOutlineCheck className="text-[17px]" />
              <span>{isSubmitting ? 'جاري الحفظ...' : editingPost ? 'حفظ التعديلات' : 'حفظ ونشر'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}