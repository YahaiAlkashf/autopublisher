export default function MediaUploader() {
  return (
    <div className="flex flex-col gap-space-xs">
      <div className="flex items-center justify-between flex-wrap gap-space-xs">
        <span className="text-label-lg font-semibold">المرفقات والوسائط القانونية المصاحبة</span>
        <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          يقبل الصور عالية الجودة، فيديوهات Reels/Shorts، أو ملفات PDF التوثيقية
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md">
        {/* Dropzone */}
        <div className="md:col-span-7 bg-light-surface-container dark:bg-dark-surface-container rounded-xl p-space-md flex flex-col items-center justify-center text-center cursor-pointer hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-all border-2 border-dashed border-light-outline-variant/40 dark:border-dark-outline-variant/40">
          <div className="w-12 h-12 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high flex items-center justify-center text-tertiary mb-space-xs">
            <span className="material-symbols-outlined text-[26px]">cloud_upload</span>
          </div>
          <p className="text-label-lg font-medium mb-0.5">
            اسحب وأفلت الملفات هنا، أو <span className="text-secondary underline">تصفح الجهاز</span>
          </p>
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            PNG, JPG, MP4, PDF (بحد أقصى 64 ميجابايت)
          </span>
        </div>

        {/* Preview */}
        <div className="md:col-span-5 bg-light-surface-container dark:bg-dark-surface-container rounded-xl p-space-sm flex flex-col justify-between shadow-sm">
          <div className="relative w-full h-28 rounded-lg overflow-hidden bg-gradient-to-br from-primary-container to-secondary-container flex items-center justify-center text-white text-xs font-semibold">
            انفوجرافيك_شرح_المادة_77
            <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/60 text-[10px] text-tertiary font-bold">
              تم الفحص
            </span>
          </div>
          <div className="flex items-center justify-between pt-space-xs mt-1">
            <div className="flex flex-col">
              <span className="text-label-sm font-semibold">1,240 × 1,240 بكسل</span>
              <span className="text-label-sm text-light-outline dark:text-dark-outline">
                1.8 ميجابايت • صورة مربعة
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                title="استبدال الملف"
                className="p-1 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">sync</span>
              </button>
              <button
                type="button"
                title="حذف"
                className="p-1 rounded bg-error-container/40 text-error hover:bg-error hover:text-on-error transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}