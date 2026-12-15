import { useState, useEffect } from 'react';
import {
  HiOutlineMagnifyingGlass,
  HiOutlinePlay,
  HiOutlinePause,
  HiOutlineTrash,
  HiOutlinePencilSquare,
  HiOutlinePaperAirplane,
  HiOutlinePhoto,
  HiOutlineVideoCamera,
  HiOutlineLink,
  HiOutlineDocumentText,
  HiOutlineChevronRight,
  HiOutlineChevronLeft,
} from 'react-icons/hi2';
import { FaFacebook, FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';

const ITEMS_PER_PAGE = 10;

const platformIconMap = {
  facebook: { icon: FaFacebook, color: '#1877F2', name: 'فيسبوك' },
  instagram: { icon: FaInstagram, color: '#E4405F', name: 'إنستجرام' },
  telegram: { icon: FaTelegram, color: '#24A1DE', name: 'تليجرام' },
  whatsapp: { icon: FaWhatsapp, color: '#25D366', name: 'واتساب' },
  youtube: { icon: FaYoutube, color: '#FF0000', name: 'يوتيوب' },
};

const statusBadgeStyles = {
  active: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  scheduled: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  paused: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  published:
    'bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant',
  failed: 'bg-red-500/10 text-red-700 dark:text-red-400',
};

const statusLabels = {
  active: 'نشط',
  scheduled: 'مجدول',
  paused: 'متوقف',
  published: 'تم النشر',
  failed: 'فشل',
};

const modeLabels = {
  now: 'فوري',
  once: 'مرة واحدة',
  recurring: 'متكرر',
};

export default function ScheduledPostsTable({
  posts = [],
  onToggleStatus,
  onPublishNow,
  onDelete,
  onEdit,
}) {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = posts.filter((post) => {
    const content = post.content || '';
    const title = post.title || '';
    const matchesSearch =
      title.toLowerCase().includes(search.toLowerCase()) ||
      content.toLowerCase().includes(search.toLowerCase());

    let matchesTab = true;
    if (activeTab === 'active') {
      matchesTab = post.status === 'active' || post.status === 'scheduled';
    } else if (activeTab === 'recurring') {
      matchesTab = post.schedule_type === 'recurring';
    } else if (activeTab === 'paused') {
      matchesTab = post.status === 'paused';
    } else if (activeTab === 'published') {
      matchesTab = post.status === 'published';
    }

    let matchesPlatform = true;
    if (selectedPlatform !== 'all') {
      matchesPlatform = Array.isArray(post.platforms) && post.platforms.includes(selectedPlatform);
    }

    return matchesSearch && matchesTab && matchesPlatform;
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [search, activeTab, selectedPlatform]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const getMediaIcon = (type) => {
    if (type === 'video') return <HiOutlineVideoCamera className="text-[15px]" />;
    if (type === 'image') return <HiOutlinePhoto className="text-[15px]" />;
    if (type === 'link') return <HiOutlineLink className="text-[15px]" />;
    return <HiOutlineDocumentText className="text-[15px]" />;
  };

  const tabs = [
    { id: 'all', label: 'الكل', count: posts.length },
    {
      id: 'active',
      label: 'نشط ومجدول',
      count: posts.filter((p) => p.status === 'active' || p.status === 'scheduled').length,
    },
    {
      id: 'recurring',
      label: 'متكرر',
      count: posts.filter((p) => p.schedule_type === 'recurring').length,
    },
    {
      id: 'paused',
      label: 'متوقف',
      count: posts.filter((p) => p.status === 'paused').length,
    },
    {
      id: 'published',
      label: 'تم النشر',
      count: posts.filter((p) => p.status === 'published').length,
    },
  ];

  const pageNumbers = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <div className="w-full rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
        {/* Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-body-sm transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-600 text-white font-semibold'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-md tabular-nums ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-light-surface-container dark:bg-dark-surface-container text-light-outline dark:text-dark-outline'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Platform Select */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <HiOutlineMagnifyingGlass className="absolute right-3 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline text-[16px]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="بحث في المنشورات..."
              className="w-full pl-3 pr-9 py-1.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container text-body-sm placeholder:text-light-outline dark:placeholder:text-dark-outline border border-light-outline-variant/50 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/50 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none cursor-pointer"
          >
            <option value="all">كل المنصات</option>
            <option value="facebook">فيسبوك</option>
            <option value="instagram">إنستجرام</option>
            <option value="telegram">تليجرام</option>
            <option value="whatsapp">واتساب</option>
            <option value="youtube">يوتيوب</option>
          </select>
        </div>
      </div>

      {/* Full-Width Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-right border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-light-surface-container-low/70 dark:bg-dark-surface-container/60 text-light-outline dark:text-dark-outline text-label-md border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
              <th className="py-3 px-4 font-semibold w-[38%]">المنشور</th>
              <th className="py-3 px-4 font-semibold">المنصات</th>
              <th className="py-3 px-4 font-semibold">موعد النشر</th>
              <th className="py-3 px-4 font-semibold">النمط</th>
              <th className="py-3 px-4 font-semibold">الحالة</th>
              <th className="py-3 px-4 text-left font-semibold">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/30">
            {paginatedPosts.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-14 text-center text-body-sm text-light-outline dark:text-dark-outline">
                  لا توجد منشورات مطابقة للعرض حالياً.
                </td>
              </tr>
            ) : (
              paginatedPosts.map((post) => {
                const isPaused = post.status === 'paused';
                const isPublished = post.status === 'published';
                const badgeStyle = statusBadgeStyles[post.status] || statusBadgeStyles.active;
                const statusLabel = statusLabels[post.status] || post.status;
                const modeLabel = modeLabels[post.schedule_type] || post.schedule_type;

                return (
                  <tr
                    key={post.id}
                    className="hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/40 transition-colors"
                  >
                    {/* Content */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-start gap-2.5">
                        {Array.isArray(post.media) && post.media.length > 0 ? (
                          <span
                            className="mt-0.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold shrink-0"
                            title={`${post.media.length} ملفات مرفقة`}
                          >
                            {getMediaIcon(post.media[0].file_type)}
                            {post.media.length > 1 && <span>{post.media.length}</span>}
                          </span>
                        ) : (
                          post.media_type &&
                          post.media_type !== 'none' && (
                            <span
                              className="mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0"
                              title={post.media_type}
                            >
                              {getMediaIcon(post.media_type)}
                            </span>
                          )
                        )}
                        <div className="min-w-0">
                          <p className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface line-clamp-1">
                            {post.title || post.content?.slice(0, 65)}
                          </p>
                          {post.title && (
                            <p className="text-[12px] text-light-outline dark:text-dark-outline line-clamp-1 mt-0.5">
                              {post.content}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Platforms */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {Array.isArray(post.platforms) && post.platforms.length > 0 ? (
                          post.platforms.map((p) => {
                            const cfg = platformIconMap[p];
                            if (!cfg) return null;
                            const Icon = cfg.icon;
                            return (
                              <span key={p} title={cfg.name} className="inline-flex">
                                <Icon className="text-[16px]" style={{ color: cfg.color }} />
                              </span>
                            );
                          })
                        ) : (
                          <span className="text-label-sm text-light-outline">الكل</span>
                        )}
                      </div>
                    </td>

                    {/* Timing */}
                    <td className="py-3.5 px-4">
                      <div className="flex flex-col">
                        <span className="text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums" dir="ltr">
                          {post.next_run_local || post.next_run_at || post.last_published_local || post.last_published_at || 'الآن'}
                        </span>
                        {post.repeat_interval_minutes && post.schedule_type === 'recurring' && (
                          <span className="text-[11px] text-light-outline dark:text-dark-outline">
                            كل {Math.round(post.repeat_interval_minutes / 60)} ساعة
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Mode */}
                    <td className="py-3.5 px-4">
                      <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {modeLabel}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-label-sm font-semibold ${badgeStyle}`}
                      >
                        {statusLabel}
                      </span>
                    </td>

                    {/* Colored Actions */}
                    <td className="py-3.5 px-4 text-left">
                      <div className="flex items-center justify-end gap-1.5">
                        {!isPublished && (
                          <button
                            type="button"
                            onClick={() => onToggleStatus(post.id)}
                            title={isPaused ? 'استئناف' : 'إيقاف مؤقت'}
                            className={`p-1.5 rounded-lg transition-colors ${
                              isPaused
                                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20'
                                : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20'
                            }`}
                          >
                            {isPaused ? (
                              <HiOutlinePlay className="text-[16px]" />
                            ) : (
                              <HiOutlinePause className="text-[16px]" />
                            )}
                          </button>
                        )}

                        {!isPublished && (
                          <button
                            type="button"
                            onClick={() => onPublishNow(post.id)}
                            title="نشر الآن"
                            className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                          >
                            <HiOutlinePaperAirplane className="text-[16px]" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onEdit(post)}
                          title="تعديل"
                          className="p-1.5 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 hover:bg-sky-500/20 transition-colors"
                        >
                          <HiOutlinePencilSquare className="text-[16px]" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onDelete(post.id)}
                          title="حذف"
                          className="p-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 transition-colors"
                        >
                          <HiOutlineTrash className="text-[16px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {filteredPosts.length > 0 && (
        <div className="px-4 py-3 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-light-surface-container-low/40 dark:bg-dark-surface-container/30">
          <span className="text-label-md text-light-outline dark:text-dark-outline tabular-nums">
            عرض {startIndex + 1} – {Math.min(startIndex + ITEMS_PER_PAGE, filteredPosts.length)} من{' '}
            {filteredPosts.length}
          </span>

          <div className="flex items-center gap-1 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="p-1.5 rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant/50 text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container disabled:opacity-40 disabled:pointer-events-none transition-colors"
              title="الصفحة السابقة"
            >
              <HiOutlineChevronRight className="text-[16px]" />
            </button>

            {pageNumbers.map((page) => {
              const isCurrent = page === safePage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`min-w-[32px] h-8 px-2 rounded-lg text-body-sm tabular-nums transition-colors ${
                    isCurrent
                      ? 'bg-emerald-600 text-white font-semibold'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="p-1.5 rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant/50 text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container disabled:opacity-40 disabled:pointer-events-none transition-colors"
              title="الصفحة التالية"
            >
              <HiOutlineChevronLeft className="text-[16px]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}