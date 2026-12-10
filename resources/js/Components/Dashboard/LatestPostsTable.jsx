import { Link } from '@inertiajs/react';
import {
  HiOutlineDocumentText,
  HiOutlineArrowLeft,
  HiOutlineArrowTopRightOnSquare,
  HiCheckCircle,
  HiPlusCircle,
} from 'react-icons/hi2';
import { FaFacebook, FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';

const platformBadgeStyles = {
  facebook: { bg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400', icon: FaFacebook, name: 'فيسبوك' },
  instagram: { bg: 'bg-pink-500/10 text-pink-600 dark:text-pink-400', icon: FaInstagram, name: 'إنستجرام' },
  telegram: { bg: 'bg-sky-500/10 text-sky-600 dark:text-sky-400', icon: FaTelegram, name: 'تليجرام' },
  youtube: { bg: 'bg-red-500/10 text-red-600 dark:text-red-400', icon: FaYoutube, name: 'يوتيوب' },
  whatsapp: { bg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400', icon: FaWhatsapp, name: 'واتساب' },
};

export default function LatestPostsTable({ posts = [], recentLogs = [] }) {
  const displayItems = posts.length > 0 ? posts : [];

  return (
    <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-2xl p-space-lg shadow-md border border-light-outline-variant/30 dark:border-dark-outline-variant/30 space-y-space-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div>
          <div className="flex items-center gap-2">
            <HiOutlineDocumentText className="text-blue-500 text-[24px]" />
            <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
              آخر المنشورات والعمليات
            </h2>
          </div>
          <p className="text-body-sm text-light-outline dark:text-dark-outline mt-1">
            سجل عمليات البث المجدولة والتلقائية عبر قنوات التواصل
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/scheduling"
            className="px-space-md py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-body-sm font-bold transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>إدارة كل الجدولة</span>
            <HiOutlineArrowLeft className="text-[16px]" />
          </Link>
        </div>
      </div>

      {/* Table / Empty State */}
      {displayItems.length === 0 ? (
        <div className="py-12 flex flex-col items-center justify-center text-center p-space-lg border border-dashed border-light-outline-variant/40 dark:border-dark-outline-variant/40 rounded-2xl bg-light-surface-container/30 dark:bg-dark-surface-container/30">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
            <HiOutlineDocumentText className="text-[28px]" />
          </div>
          <h3 className="text-body-lg font-bold text-light-on-surface dark:text-dark-on-surface">
            لا توجد منشورات مضافة بعد
          </h3>
          <p className="text-body-sm text-light-outline dark:text-dark-outline max-w-sm mt-1 mb-4">
            ابدأ بإنشاء وجدولة أول منشور ليتم إطلاقه تلقائياً عبر منصات التواصل الاجتماعي الخاصة بك.
          </p>
          <Link
            href="/scheduling?create=true"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-body-sm font-bold shadow-md shadow-blue-600/20 transition-all"
          >
            <HiPlusCircle className="text-[20px]" />
            <span>إضافة أول منشور الآن</span>
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-light-surface-container dark:bg-dark-surface-container text-light-outline dark:text-dark-outline text-label-md border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20">
                <th className="py-3 px-4 rounded-r-xl font-bold">محتوى المنشور</th>
                <th className="py-3 px-4 font-bold">المنصات</th>
                <th className="py-3 px-4 font-bold">التوقيت</th>
                <th className="py-3 px-4 font-bold">المعرّف</th>
                <th className="py-3 px-4 font-bold">الحالة</th>
                <th className="py-3 px-4 text-left rounded-l-xl font-bold">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/20 dark:divide-dark-outline-variant/20">
              {displayItems.map((post) => {
                const platforms = Array.isArray(post.platforms) ? post.platforms : [];
                return (
                  <tr
                    key={post.id}
                    className="hover:bg-light-surface-container/60 dark:hover:bg-dark-surface-container/60 transition-colors group"
                  >
                    <td className="py-3.5 px-4 max-w-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                          <HiOutlineDocumentText className="text-[20px]" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-bold text-body-sm text-light-on-surface dark:text-dark-on-surface group-hover:text-blue-600 transition-colors line-clamp-1">
                            {post.title || post.content?.slice(0, 50)}
                          </span>
                          <span className="text-[12px] text-light-outline dark:text-dark-outline line-clamp-1">
                            {post.content}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {platforms.map((p) => {
                          const cfg = platformBadgeStyles[p];
                          if (!cfg) return null;
                          const Icon = cfg.icon;
                          return (
                            <span
                              key={p}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold ${cfg.bg}`}
                            >
                              <Icon className="text-[13px]" />
                              <span>{cfg.name}</span>
                            </span>
                          );
                        })}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-light-on-surface-variant dark:text-dark-on-surface-variant text-body-sm font-medium">
                      {post.next_run_at || post.last_published_at || post.created_at || 'الآن'}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-label-sm text-light-outline dark:text-dark-outline">
                      #{post.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-bold border ${
                          post.status === 'published'
                            ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
                            : post.status === 'active'
                            ? 'bg-blue-500/10 text-blue-600 border-blue-500/20'
                            : 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                        }`}
                      >
                        <HiCheckCircle className="text-[16px]" />
                        <span>
                          {post.status === 'published'
                            ? 'نُشر بنجاح'
                            : post.status === 'active'
                            ? 'نشط مجدول'
                            : 'متوقف'}
                        </span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-left">
                      <Link
                        href="/scheduling"
                        title="عرض وتعديل في الجدولة"
                        className="w-9 h-9 rounded-xl bg-light-surface-container dark:bg-dark-surface-container inline-flex items-center justify-center text-light-outline dark:text-dark-outline hover:text-blue-600 dark:hover:text-blue-400 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-all"
                      >
                        <HiOutlineArrowTopRightOnSquare className="text-[18px]" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
