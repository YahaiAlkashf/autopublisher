import { useState } from 'react';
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
  HiOutlineClock,
  HiOutlineExclamationCircle,
} from 'react-icons/hi2';
import { FaFacebook, FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';

const platformIconMap = {
  facebook: { icon: FaFacebook, color: '#1877F2', name: 'فيسبوك' },
  instagram: { icon: FaInstagram, color: '#E4405F', name: 'إنستجرام' },
  telegram: { icon: FaTelegram, color: '#24A1DE', name: 'تليجرام' },
  whatsapp: { icon: FaWhatsapp, color: '#25D366', name: 'واتساب' },
  youtube: { icon: FaYoutube, color: '#FF0000', name: 'يوتيوب' },
};

const statusBadgeStyles = {
  active: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  scheduled: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
  paused: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  published: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
  failed: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
};

const statusLabels = {
  active: 'نشط • قيد التشغيل',
  scheduled: 'مجدول للإطلاق',
  paused: 'متوقف مؤقتاً',
  published: 'تم النشر بنجاح',
  failed: 'تعثر النشر',
};

const modeLabels = {
  now: 'فوري',
  once: 'لمرة واحدة',
  recurring: 'دوري متكرر',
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

  const getMediaIcon = (type) => {
    if (type === 'video') return <HiOutlineVideoCamera className="text-[14px]" />;
    if (type === 'image') return <HiOutlinePhoto className="text-[14px]" />;
    if (type === 'link') return <HiOutlineLink className="text-[14px]" />;
    return <HiOutlineDocumentText className="text-[14px]" />;
  };

  return (
    <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-2xl p-space-lg shadow-md border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col space-y-space-md">
      {/* Header with Search and Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
        <div>
          <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
            جدول قائمة المنشورات المجدولة
          </h2>
          <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
            متابعة حالة المنشورات، مواعيد الإطلاق التلقائي، وتعديل الجدولة
          </p>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-72">
            <HiOutlineMagnifyingGlass className="absolute right-3 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline text-[18px]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="بحث في محتوى المنشور..."
              className="w-full pl-3 pr-9 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container placeholder:text-light-outline dark:placeholder:text-dark-outline text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-3 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm font-medium border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-blue-500 focus:outline-none cursor-pointer"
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

      {/* Tabs */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container overflow-x-auto">
        {[
          { id: 'all', label: 'الكل', count: posts.length },
          {
            id: 'active',
            label: 'نشط ومجدول',
            count: posts.filter((p) => p.status === 'active' || p.status === 'scheduled').length,
          },
          {
            id: 'recurring',
            label: 'دوري متكرر',
            count: posts.filter((p) => p.schedule_type === 'recurring').length,
          },
          {
            id: 'paused',
            label: 'متوقف مؤقتاً',
            count: posts.filter((p) => p.status === 'paused').length,
          },
          {
            id: 'published',
            label: 'تم النشر',
            count: posts.filter((p) => p.status === 'published').length,
          },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-body-sm transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface font-medium hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-outline dark:text-dark-outline'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
        <table className="w-full text-right border-collapse min-w-[760px]">
          <thead>
            <tr className="bg-light-surface-container dark:bg-dark-surface-container text-light-outline dark:text-dark-outline text-label-md border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20">
              <th className="py-3 px-4 font-bold">المنشور والمحتوى</th>
              <th className="py-3 px-4 font-bold">المنصات</th>
              <th className="py-3 px-4 font-bold">توقيت النشر القادم</th>
              <th className="py-3 px-4 font-bold">النمط</th>
              <th className="py-3 px-4 font-bold">الحالة</th>
              <th className="py-3 px-4 text-left font-bold">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/20 dark:divide-dark-outline-variant/20">
            {filteredPosts.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-light-outline dark:text-dark-outline">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <HiOutlineExclamationCircle className="text-[28px] text-light-outline" />
                    <p className="text-body-sm font-medium">لا توجد منشورات في هذا القسم حالياً.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredPosts.map((post) => {
                const isPaused = post.status === 'paused';
                const isPublished = post.status === 'published';
                const badgeStyle = statusBadgeStyles[post.status] || statusBadgeStyles.active;
                const statusLabel = statusLabels[post.status] || post.status;
                const modeLabel = modeLabels[post.schedule_type] || post.schedule_type;

                return (
                  <tr
                    key={post.id}
                    className="hover:bg-light-surface-container/50 dark:hover:bg-dark-surface-container/50 transition-colors group"
                  >
                    {/* Content Preview */}
                    <td className="py-4 px-4 max-w-xs">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          {post.media_type && post.media_type !== 'none' && (
                            <span
                              className="p-1 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-blue-500 shrink-0"
                              title={post.media_type}
                            >
                              {getMediaIcon(post.media_type)}
                            </span>
                          )}
                          <span className="font-bold text-body-sm text-light-on-surface dark:text-dark-on-surface group-hover:text-blue-600 transition-colors line-clamp-1">
                            {post.title || post.content?.slice(0, 50)}
                          </span>
                        </div>
                        <p className="text-[12px] text-light-outline dark:text-dark-outline line-clamp-2 leading-relaxed">
                          {post.content}
                        </p>
                      </div>
                    </td>

                    {/* Platforms */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {Array.isArray(post.platforms) && post.platforms.length > 0 ? (
                          post.platforms.map((p) => {
                            const cfg = platformIconMap[p];
                            if (!cfg) return null;
                            const Icon = cfg.icon;
                            return (
                              <span
                                key={p}
                                className="w-7 h-7 rounded-lg flex items-center justify-center shadow-xs"
                                style={{ backgroundColor: `${cfg.color}15`, color: cfg.color }}
                                title={cfg.name}
                              >
                                <Icon className="text-[14px]" />
                              </span>
                            );
                          })
                        ) : (
                          <span className="text-[11px] text-light-outline">كافة القنوات</span>
                        )}
                      </div>
                    </td>

                    {/* Timing */}
                    <td className="py-4 px-4">
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5 text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                          <HiOutlineClock className="text-blue-500 text-[16px] shrink-0" />
                          <span>{post.next_run_at || post.last_published_at || 'الآن'}</span>
                        </div>
                        {post.repeat_interval_minutes && post.schedule_type === 'recurring' && (
                          <span className="text-[11px] text-light-outline dark:text-dark-outline">
                            يتكرر كل {Math.round(post.repeat_interval_minutes / 60)} ساعة
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Mode */}
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 text-label-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container dark:bg-dark-surface-container px-2.5 py-1 rounded-lg">
                        {modeLabel}
                      </span>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm font-bold border ${badgeStyle}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                        {statusLabel}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-left">
                      <div className="flex items-center justify-end gap-1">
                        {!isPublished && (
                          <button
                            type="button"
                            onClick={() => onToggleStatus(post.id)}
                            title={isPaused ? 'استئناف النشر' : 'إيقاف مؤقت'}
                            className={`p-2 rounded-xl transition-all ${
                              isPaused
                                ? 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20'
                                : 'bg-amber-500/10 text-amber-600 hover:bg-amber-500/20'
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
                            title="نشر فوري الآن"
                            className="p-2 rounded-xl bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 transition-all"
                          >
                            <HiOutlinePaperAirplane className="text-[16px]" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onEdit(post)}
                          title="تعديل المنشور"
                          className="p-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-light-outline dark:text-dark-outline hover:text-light-on-surface transition-all"
                        >
                          <HiOutlinePencilSquare className="text-[16px]" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onDelete(post.id)}
                          title="حذف المنشور"
                          className="p-2 rounded-xl bg-red-500/10 text-red-600 hover:bg-red-500/20 transition-all"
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
    </div>
  );
}
