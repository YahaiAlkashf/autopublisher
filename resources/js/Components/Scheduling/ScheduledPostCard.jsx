const statusStyles = {
  active: { bg: 'bg-emerald-100 dark:bg-emerald-950', text: 'text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-400' },
  scheduled: { bg: 'bg-blue-100 dark:bg-blue-950', text: 'text-blue-700 dark:text-blue-300', dot: 'bg-secondary' },
  paused: { bg: 'bg-amber-100 dark:bg-amber-950', text: 'text-amber-700 dark:text-amber-300', dot: 'bg-tertiary' },
  published: { bg: 'bg-sky-100 dark:bg-sky-950', text: 'text-sky-700 dark:text-sky-300', dot: 'bg-sky-400' },
};

const platformColors = {
  facebook: '#1877F2',
  instagram: '#E4405F',
  telegram: '#24A1DE',
  whatsapp: '#25D366',
  youtube: '#FF0000',
};

export default function ScheduledPostCard({ post }) {
  const style = statusStyles[post.status] || statusStyles.scheduled;

  return (
    <div className="bg-light-surface-container dark:bg-dark-surface-container rounded-xl p-space-md flex flex-col gap-space-sm shadow-sm">
      {/* Badges row */}
      <div className="flex items-center justify-between flex-wrap gap-space-xs">
        <div className="flex items-center gap-space-xs flex-wrap">
          <span
            className={`px-2 py-0.5 rounded text-[11px] font-semibold flex items-center gap-1 ${style.bg} ${style.text}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
            <span>{post.statusLabel}</span>
          </span>
          <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-light-surface-container-high dark:bg-dark-surface-container-high">
            {post.category}
          </span>
        </div>
        <div className="flex items-center gap-1 text-tertiary text-label-sm">
          <span className="material-symbols-outlined text-[16px]">alarm</span>
          <span>{post.timing}</span>
        </div>
      </div>

      {/* Content */}
      <p
        className={`text-body-sm leading-relaxed line-clamp-2 ${
          post.status === 'paused' ? 'text-light-on-surface-variant dark:text-dark-on-surface-variant' : ''
        }`}
      >
        {post.content}
      </p>

      {/* Footer */}
      {post.status === 'published' && post.stats ? (
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-tertiary flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">query_stats</span>
            <span>
              تفاعل المنشور: {post.stats.views.toLocaleString('ar-EG')} مشاهدة و{' '}
              {post.stats.shares.toLocaleString('ar-EG')} مشاركة
            </span>
          </span>
          <button type="button" className="text-xs text-secondary hover:underline">
            إعادة الجدولة
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between pt-space-xs bg-light-surface-container-high/40 dark:bg-dark-surface-container-high/40 p-2 rounded-lg">
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant ml-1">
              المنصات:
            </span>
            {post.platforms.slice(0, 4).map((p) => (
              <span
                key={p}
                className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: `${platformColors[p]}33`,
                  color: platformColors[p],
                }}
                title={p}
              >
                <span className="material-symbols-outlined text-[12px]">public</span>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1">
            {post.status === 'paused' && (
              <button
                type="button"
                title="استئناف النشر التلقائي"
                className="flex items-center gap-1 px-2 py-1 rounded bg-tertiary/20 hover:bg-tertiary hover:text-on-tertiary text-tertiary text-xs transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                <span>استئناف</span>
              </button>
            )}
            {post.status === 'active' && (
              <button
                type="button"
                title="إيقاف مؤقت"
                className="p-1 rounded hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-tertiary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">pause_circle</span>
              </button>
            )}
            {post.status === 'scheduled' && (
              <button
                type="button"
                title="تقديم النشر الآن"
                className="p-1 rounded hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">publish</span>
              </button>
            )}
            <button
              type="button"
              title="تعديل"
              className="p-1 rounded hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">edit</span>
            </button>
            <button
              type="button"
              title="حذف"
              className="p-1 rounded hover:bg-error-container/40 text-error transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">delete</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}