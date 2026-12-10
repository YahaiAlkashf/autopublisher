import { useState } from 'react';

const MAX_CHARS = 2200;

export default function PostEditor() {
  const [content, setContent] = useState('');

  const overLimit = content.length > 2000;

  return (
    <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-2xl p-space-lg lg:p-space-xl shadow-md flex flex-col gap-space-lg">
      {/* Header */}
      <div className="flex items-center justify-between pb-space-xs">
        <div className="flex items-center gap-space-sm">
          <div className="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
            <span className="material-symbols-outlined text-[22px]">post_add</span>
          </div>
          <div className="flex flex-col">
            <h2 className="font-serif text-headline-md font-bold">محرر الاستشارة والنشر</h2>
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              إعداد النص القانوني والوسائط والمنصات المقترنة
            </span>
          </div>
        </div>
        <div className="flex items-center gap-space-xs bg-light-surface-container dark:bg-dark-surface-container px-space-sm py-1 rounded-lg">
          <span className="material-symbols-outlined text-tertiary text-[16px]">verified</span>
          <span className="text-label-sm">نمط الصياغة المعتمدة</span>
        </div>
      </div>

      {/* Label + templates */}
      <div className="flex flex-col gap-space-xs">
        <div className="flex items-center justify-between">
          <label className="text-label-lg font-semibold flex items-center gap-1.5">
            <span>نص المنشور / المادة التوعوية</span>
            <span className="text-tertiary">*</span>
          </label>
          <div className="flex items-center gap-space-xs">
            <button
              type="button"
              className="px-2 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-xs text-primary transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">gavel</span>
              <span>قالب نظام العمل</span>
            </button>
            <button
              type="button"
              className="px-2 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-xs text-primary transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">corporate_fare</span>
              <span>قالب الشركات</span>
            </button>
          </div>
        </div>

        {/* Editor */}
        <div className="bg-light-surface-container dark:bg-dark-surface-container rounded-xl overflow-hidden flex flex-col">
          {/* Toolbar */}
          <div className="bg-light-surface-container-high dark:bg-dark-surface-container-high px-space-md py-space-xs flex items-center justify-between flex-wrap gap-space-xs">
            <div className="flex items-center gap-space-xs">
              {['format_bold', 'format_italic', 'format_list_bulleted', 'format_quote'].map((icon) => (
                <button
                  key={icon}
                  type="button"
                  className="w-7 h-7 rounded hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[17px]">{icon}</span>
                </button>
              ))}
              <span className="h-4 w-px bg-light-outline-variant dark:bg-dark-outline-variant mx-1" />
              <button
                type="button"
                className="px-2 py-0.5 rounded hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest flex items-center gap-1 text-tertiary text-label-sm"
              >
                <span className="material-symbols-outlined text-[16px]">tag</span>
                <span>وسوم حقوقية</span>
              </button>
              <button
                type="button"
                className="px-2 py-0.5 rounded hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest flex items-center gap-1 text-secondary text-label-sm"
              >
                <span className="material-symbols-outlined text-[16px]">balance</span>
                <span>المادة القانونية</span>
              </button>
            </div>
            <button
              type="button"
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-tertiary text-label-sm transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
              <span>تدقيق الذكاء الاصطناعي القانوني</span>
            </button>
          </div>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            maxLength={MAX_CHARS}
            placeholder="اكتب الاستشارة أو التنبيه النظامي هنا... مثال: طبقاً للمادة (77) من نظام العمل السعودي الصادر بالمرسوم الملكي..."
            className="w-full bg-transparent px-space-md py-space-md placeholder:text-light-outline dark:placeholder:text-dark-outline text-body-md focus:outline-none resize-y min-h-[140px] leading-relaxed"
          />

          <div className="px-space-md py-space-xs bg-light-surface-container-high/60 dark:bg-dark-surface-container-high/60 flex items-center justify-between text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <div className="flex items-center gap-space-sm">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                <span>مناسب للمنصات الطويلة والموجزة</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`font-bold ${overLimit ? 'text-error' : 'text-tertiary'}`}>
                {content.length}
              </span>
              <span>/</span>
              <span>{MAX_CHARS.toLocaleString('ar-EG')} حرف كحد أقصى</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}