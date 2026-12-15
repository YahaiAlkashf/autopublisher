import { useState, useEffect, useRef } from 'react';
import {
  HiXMark,
  HiOutlineSparkles,
  HiOutlinePhoto,
  HiOutlineCalendar,
  HiPlusCircle,
  HiOutlineCheck,
  HiOutlineTag,
  HiOutlineLink,
  HiOutlineTrash,
  HiOutlineExclamationTriangle,
  HiOutlineVideoCamera,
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
  const [selectedPlatforms, setSelectedPlatforms] = useState(['facebook', 'telegram', 'whatsapp']);
  const [scheduleType, setScheduleType] = useState('now');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [repeatIntervalMinutes, setRepeatIntervalMinutes] = useState(1440);

  // Existing media from DB (when editing) & newly picked files
  const [existingMedia, setExistingMedia] = useState([]);
  const [removedMediaIds, setRemovedMediaIds] = useState([]);
  const [newFiles, setNewFiles] = useState([]); // [{ file, previewUrl, type }]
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
        const rawRunAt = editingPost.next_run_local || editingPost.next_run_at;
        if (rawRunAt) {
          const parts = rawRunAt.split(' ');
          setDate(parts[0] || `${yyyy}-${mm}-${dd}`);
          setTime(parts[1] ? parts[1].slice(0, 5) : `${hh}:${min}`);
        } else {
          setDate(`${yyyy}-${mm}-${dd}`);
          setTime(`${hh}:${min}`);
        }
        setExistingMedia(Array.isArray(editingPost.media) ? editingPost.media : []);
        setRemovedMediaIds([]);
        setNewFiles([]);
      } else {
        setContent('');
        setSelectedPlatforms(['facebook', 'telegram', 'whatsapp']);
        setScheduleType('now');
        setDate(`${yyyy}-${mm}-${dd}`);
        setTime(`${hh}:${min}`);
        setRepeatIntervalMinutes(1440);
        setExistingMedia([]);
        setRemovedMediaIds([]);
        setNewFiles([]);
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
    const picked = Array.from(e.target.files || []);
    if (picked.length === 0) return;

    const mapped = picked.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
      type: file.type.startsWith('video/') ? 'video' : 'image',
    }));

    setNewFiles((prev) => [...prev, ...mapped]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemoveExistingMedia = (mediaId) => {
    setExistingMedia((prev) => prev.filter((m) => m.id !== mediaId));
    setRemovedMediaIds((prev) => [...prev, mediaId]);
  };

  const handleRemoveNewFile = (index) => {
    setNewFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  // Compute combined media types for live validation guards
  const allMediaTypes = [
    ...existingMedia.map((m) => m.file_type),
    ...newFiles.map((f) => f.type),
  ];
  const totalMediaCount = allMediaTypes.length;
  const hasAnyVideo = allMediaTypes.includes('video');

  const platformWarnings = [];
  if (selectedPlatforms.includes('instagram') && totalMediaCount === 0) {
    platformWarnings.push(
      'منصة إنستجرام تتطلب رفع صورة أو فيديو واحد على الأقل، ولا يمكن نشر نص فقط.'
    );
  }
  if (selectedPlatforms.includes('youtube') && !hasAnyVideo) {
    platformWarnings.push(
      'منصة يوتيوب تتطلب رفع ملف فيديو (MP4 / MOV)، ولا تقبل نصوصاً أو صوراً فقط.'
    );
  }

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
    if (platformWarnings.length > 0) {
      alert(platformWarnings[0]);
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

    newFiles.forEach((item) => {
      formData.append('media_files[]', item.file);
    });

    removedMediaIds.forEach((id) => {
      formData.append('removed_media_ids[]', id);
    });

    onSubmit(formData, !!editingPost);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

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
                  ? 'تعديل النص، الملفات، المنصات، أو مواعيد الإطلاق التلقائي'
                  : 'صياغة المحتوى، إرفاق ملف واحد أو أكثر، وجدولة النشر الآلي'}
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
                placeholder="اكتب المحتوى التسويقي أو المنشور هنا..."
                className="w-full bg-transparent px-4 py-3 placeholder:text-light-outline dark:placeholder:text-dark-outline text-body-sm focus:outline-none resize-y min-h-[120px] leading-relaxed"
              />
            </div>
          </div>

          {/* Multi-Media Attachment */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface flex items-center gap-1.5">
                <HiOutlinePhoto className="text-[18px] text-blue-500" />
                <span>الوسائط والمرفقات (يمكنك اختيار أكثر من ملف)</span>
              </label>
              {totalMediaCount > 0 && (
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  {totalMediaCount} ملفات مرفقة
                </span>
              )}
            </div>

            <div className="p-4 rounded-2xl border-2 border-dashed border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface-container/40 dark:bg-dark-surface-container/40 space-y-3">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp,video/mp4,video/quicktime"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <HiOutlinePhoto className="text-[22px]" />
                  </div>
                  <div>
                    <p className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                      أضف صوراً أو فيديوهات للمنشور
                    </p>
                    <span className="text-[11px] text-light-outline dark:text-dark-outline">
                      JPG, PNG, WebP, MP4, MOV بحد أقصى 50 ميجابايت للملف
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-body-sm font-bold transition-colors shadow-sm shrink-0"
                >
                  + إضافة ملفات
                </button>
              </div>

              {/* Previews Grid */}
              {totalMediaCount > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20">
                  {existingMedia.map((m) => (
                    <div
                      key={`existing-${m.id}`}
                      className="relative group rounded-xl overflow-hidden bg-slate-900 border border-light-outline-variant/30 aspect-square"
                    >
                      {m.file_type === 'video' ? (
                        <video src={m.url} className="w-full h-full object-cover" />
                      ) : (
                        <img src={m.url} alt={m.original_name || 'media'} className="w-full h-full object-cover" />
                      )}
                      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-bold flex items-center gap-1">
                        {m.file_type === 'video' ? (
                          <HiOutlineVideoCamera className="text-[12px]" />
                        ) : (
                          <HiOutlinePhoto className="text-[12px]" />
                        )}
                        {m.file_type === 'video' ? 'فيديو' : 'صورة'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveExistingMedia(m.id)}
                        title="حذف الملف"
                        className="absolute top-1.5 left-1.5 w-7 h-7 rounded-lg bg-red-600 text-white flex items-center justify-center opacity-90 hover:opacity-100 shadow"
                      >
                        <HiOutlineTrash className="text-[14px]" />
                      </button>
                    </div>
                  ))}

                  {newFiles.map((item, idx) => (
                    <div
                      key={`new-${idx}`}
                      className="relative group rounded-xl overflow-hidden bg-slate-900 border border-blue-500/40 aspect-square"
                    >
                      {item.type === 'video' ? (
                        <video src={item.previewUrl} className="w-full h-full object-cover" />
                      ) : (
                        <img src={item.previewUrl} alt={item.file.name} className="w-full h-full object-cover" />
                      )}
                      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-bold flex items-center gap-1">
                        {item.type === 'video' ? (
                          <HiOutlineVideoCamera className="text-[12px]" />
                        ) : (
                          <HiOutlinePhoto className="text-[12px]" />
                        )}
                        {item.type === 'video' ? 'فيديو' : 'صورة'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveNewFile(idx)}
                        title="إزالة الملف"
                        className="absolute top-1.5 left-1.5 w-7 h-7 rounded-lg bg-red-600 text-white flex items-center justify-center opacity-90 hover:opacity-100 shadow"
                      >
                        <HiOutlineTrash className="text-[14px]" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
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
                        {platform.id === 'youtube'
                          ? 'فيديو فقط'
                          : platform.id === 'instagram'
                          ? 'صورة أو فيديو'
                          : isSelected
                          ? 'محدد للنشر'
                          : 'غير محدد'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Platform Guard Warnings */}
            {platformWarnings.length > 0 && (
              <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 space-y-1">
                {platformWarnings.map((warn, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-red-600 dark:text-red-400 text-body-sm font-bold"
                  >
                    <HiOutlineExclamationTriangle className="text-[18px] shrink-0" />
                    <span>{warn}</span>
                  </div>
                ))}
              </div>
            )}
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
              disabled={isSubmitting || platformWarnings.length > 0}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-body-sm shadow-lg shadow-blue-600/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <HiOutlineCheck className="text-[18px]" />
              <span>
                {isSubmitting ? 'جاري الحفظ...' : editingPost ? 'تحديث المنشور' : 'تأكيد وجدولة المنشور'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
