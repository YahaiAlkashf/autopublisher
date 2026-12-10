import { useState, useEffect, useRef } from 'react';
import {
  HiXMark,
  HiOutlineSparkles,
  HiOutlinePhoto,
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineArrowPath,
  HiPlusCircle,
  HiOutlineCheck,
  HiOutlineTag,
  HiOutlineLink,
} from 'react-icons/hi2';
import { FaFacebook, FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';
import { platformsData, frequencyOptions } from '../../data/schedulingData';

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

  const handleApplyTemplate = (type) => {
    if (type === 'promo') {
      setContent(
        '🔥 عرض استثنائي وتخفيضات نهاية الأسبوع!\n\nاحصل على خصم 25% على كافة باقاتنا الرقمية لفترة محدودة.\nاستخدم الكود: PROMO25 عند الاشتراك.\n\n🔗 رابط العرض: https://example.com/offer\n#عروض #تسويق #خصومات'
      );
    } else if (type === 'tips') {
      setContent(
        '💡 5 نصائح ذهبية لزيادة وصول وتفاعل منشوراتك:\n\n1. انشر في ساعات الذروة اليومية.\n2. استخدم صوراً عالية الجودة وتصميمات مميزة.\n3. اطرح سؤالاً تفاعلياً يحفز التعليقات.\n\nما هي أكثر منصة تحقق لك نتائج؟ شاركنا رأيك 👇\n#صناعة_المحتوى #تسويق_رقمي'
      );
    }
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shadow-2xl border border-light-outline-variant/30 dark:border-dark-outline-variant/30 z-10 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-space-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-600/20">
              <HiPlusCircle className="text-[22px]" />
            </div>
            <div>
              <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                {editingPost ? 'تعديل المنشور المجدول' : 'إضافة وجدولة منشور جديد'}
              </h2>
              <p className="text-body-sm text-light-outline dark:text-dark-outline">
                {editingPost
                  ? 'تعديل النص، المنصات، أو مواعيد الإطلاق التلقائي'
                  : 'صياغة المحتوى واختيار المنصات وجدولة النشر الآلي'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center text-light-outline dark:text-dark-outline hover:text-light-on-surface transition-colors"
          >
            <HiXMark className="text-[22px]" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-space-lg overflow-y-auto space-y-space-lg flex-1">
          {/* Quick templates */}
          <div className="flex items-center gap-2 flex-wrap text-label-sm">
            <span className="text-light-outline dark:text-dark-outline font-medium">قوالب جاهزة:</span>
            <button
              type="button"
              onClick={() => handleApplyTemplate('promo')}
              className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 font-bold transition-colors"
            >
              قالب عرض ترويجي
            </button>
            <button
              type="button"
              onClick={() => handleApplyTemplate('tips')}
              className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 font-bold transition-colors"
            >
              قالب نصائح تفاعلية
            </button>
          </div>

          {/* Post Content */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-1.5">
                <span>نص ومحتوى المنشور</span>
                <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-light-outline dark:text-dark-outline">
                {content.length} حرف
              </span>
            </div>
            <div className="rounded-2xl border border-light-outline-variant/30 dark:border-dark-outline-variant/30 overflow-hidden bg-light-surface-container dark:bg-dark-surface-container">
              {/* Quick AI & toolbar */}
              <div className="flex items-center justify-between px-3 py-2 bg-light-surface-container-high dark:bg-dark-surface-container-high border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20 flex-wrap gap-2">
                <div className="flex items-center gap-1 text-label-sm">
                  <button
                    type="button"
                    onClick={() => setContent((prev) => prev + '\n#تسويق_رقمي #نمو #محتوى')}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container text-blue-600 dark:text-blue-400 font-bold transition-colors"
                  >
                    <HiOutlineTag className="text-[14px]" />
                    <span>إضافة هاشتاقات</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setContent((prev) => prev + ' https://')}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container text-light-outline dark:text-dark-outline hover:text-light-on-surface transition-colors"
                  >
                    <HiOutlineLink className="text-[14px]" />
                    <span>إدراج رابط</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!content) return;
                    setContent((prev) => `✨ ${prev.trim()}\n\n💬 شاركنا رأيك في التعليقات!`);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400 font-bold text-label-sm hover:bg-blue-600/20 transition-colors"
                >
                  <HiOutlineSparkles className="text-[15px]" />
                  <span>تحسين الصياغة الذكية</span>
                </button>
              </div>

              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                required
                placeholder="اكتب المحتوى التسويقي أو المنشور هنا... يمكنك إضافة الروابط والهاشتاقات المناسبة..."
                className="w-full bg-transparent px-4 py-3 placeholder:text-light-outline dark:placeholder:text-dark-outline text-body-sm focus:outline-none resize-y min-h-[130px] leading-relaxed"
              />
            </div>
          </div>

          {/* Media Attachment */}
          <div className="space-y-1.5">
            <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-1.5">
              <HiOutlinePhoto className="text-[18px] text-blue-500" />
              <span>الوسائط والمرفقات (اختياري)</span>
            </label>
            <div className="p-4 rounded-2xl border-2 border-dashed border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface-container/40 dark:bg-dark-surface-container/40 flex flex-col sm:flex-row items-center justify-between gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,video/mp4,video/quicktime"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex items-center gap-3">
                {mediaPreview ? (
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-900 border border-light-outline-variant/30 flex items-center justify-center shrink-0">
                    {mediaFile?.type?.startsWith('video/') || editingPost?.media_type === 'video' ? (
                      <video src={mediaPreview} className="w-full h-full object-cover" />
                    ) : (
                      <img src={mediaPreview} alt="المرفق" className="w-full h-full object-cover" />
                    )}
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <HiOutlinePhoto className="text-[24px]" />
                  </div>
                )}
                <div>
                  <p className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                    {mediaFile ? mediaFile.name : editingPost?.media_path ? 'مرفق محفوظ مسبقاً' : 'اختر صورة أو فيديو للمنشور'}
                  </p>
                  <span className="text-[11px] text-light-outline dark:text-dark-outline">
                    JPG, PNG, WebP, MP4 بحد أقصى 50 ميجابايت
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-1.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-body-sm font-bold transition-colors border border-light-outline-variant/30"
                >
                  {mediaPreview ? 'تغيير الملف' : 'اختيار ملف'}
                </button>
                {mediaPreview && (
                  <button
                    type="button"
                    onClick={handleRemoveMedia}
                    className="px-2.5 py-1.5 rounded-xl text-red-500 hover:bg-red-500/10 text-label-sm font-bold"
                  >
                    حذف المرفق
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Target Platforms */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                المنصات المستهدفة للنشر
              </label>
              <button
                type="button"
                onClick={selectAllPlatforms}
                className="text-label-sm text-blue-600 dark:text-blue-400 font-bold hover:underline"
              >
                {selectedPlatforms.length === platformsData.length ? 'إلغاء تحديد الكل' : 'تحديد كل المنصات'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {platformsData.map((platform) => {
                const Icon = platformIconMap[platform.id] || FaFacebook;
                const isSelected = selectedPlatforms.includes(platform.id);
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => togglePlatform(platform.id)}
                    className={`flex items-center gap-2.5 p-3 rounded-2xl border transition-all text-right ${
                      isSelected
                        ? 'bg-blue-600/10 border-blue-500 dark:border-blue-400 text-light-on-surface dark:text-dark-on-surface shadow-sm'
                        : 'bg-light-surface-container dark:bg-dark-surface-container border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Icon className="text-[20px] shrink-0" style={{ color: platform.color }} />
                    <div className="flex flex-col min-w-0">
                      <span className="text-body-sm font-bold truncate">{platform.name}</span>
                      <span className="text-[10px] text-light-outline dark:text-dark-outline truncate">
                        {isSelected ? 'محدد للنشر' : 'غير محدد'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scheduling Mode & Time */}
          <div className="space-y-3 pt-2 border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20">
            <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
              <HiOutlineCalendar className="text-[18px] text-blue-500" />
              <span>نمط وتوقيت الجدولة</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'now', title: 'نشر فوري الآن', desc: 'إطلاق مباشر لكافة المنصات' },
                { id: 'once', title: 'جدولة لمرة واحدة', desc: 'تحديد يوم وتوقيت محدد' },
                { id: 'recurring', title: 'نشر دوري متكرر', desc: 'إعادة بث دورية أوتوماتيكية' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setScheduleType(m.id)}
                  className={`flex flex-col p-3 rounded-2xl border text-right transition-all ${
                    scheduleType === m.id
                      ? 'bg-blue-600/10 border-blue-500 dark:border-blue-400 shadow-sm'
                      : 'bg-light-surface-container dark:bg-dark-surface-container border-transparent hover:bg-light-surface-container-high'
                  }`}
                >
                  <span className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                    {m.title}
                  </span>
                  <span className="text-[11px] text-light-outline dark:text-dark-outline mt-0.5">
                    {m.desc}
                  </span>
                </button>
              ))}
            </div>

            {scheduleType !== 'now' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-2xl bg-light-surface-container dark:bg-dark-surface-container">
                <div>
                  <label className="text-[11px] font-bold text-light-outline dark:text-dark-outline block mb-1">
                    تاريخ النشر
                  </label>
                  <input
                    type="date"
                    value={date}
                    required
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-body-sm font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-light-outline dark:text-dark-outline block mb-1">
                    توقيت النشر
                  </label>
                  <input
                    type="time"
                    value={time}
                    required
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-body-sm font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                {scheduleType === 'recurring' && (
                  <div>
                    <label className="text-[11px] font-bold text-light-outline dark:text-dark-outline block mb-1">
                      معدل التكرار
                    </label>
                    <select
                      value={repeatIntervalMinutes}
                      onChange={(e) => setRepeatIntervalMinutes(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-light-surface-container-high dark:bg-dark-surface-container-high text-body-sm font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value={60}>كل ساعة</option>
                      <option value={120}>كل ساعتين</option>
                      <option value={360}>كل 6 ساعات</option>
                      <option value={1440}>كل 24 ساعة (يومياً)</option>
                      <option value={10080}>كل أسبوع</option>
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-space-md border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-bold text-body-sm transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-body-sm shadow-lg shadow-blue-600/25 transition-all disabled:opacity-50"
            >
              <HiOutlineCheck className="text-[18px]" />
              <span>{isSubmitting ? 'جاري الحفظ...' : editingPost ? 'تحديث المنشور' : 'تأكيد وجدولة المنشور'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
