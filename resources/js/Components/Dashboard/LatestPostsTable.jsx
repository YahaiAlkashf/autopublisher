import { Link } from '@inertiajs/react';
import {
  HiOutlineDocumentText,
  HiOutlineArrowLeft,
  HiOutlineArrowTopRightOnSquare,
  HiPlus,
} from 'react-icons/hi2';
import { FaFacebook, FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';

const platformBadgeStyles = {
  facebook: { icon: FaFacebook, color: '#1877F2', name: 'فيسبوك' },
  instagram: { icon: FaInstagram, color: '#E4405F', name: 'إنستجرام' },
  telegram: { icon: FaTelegram, color: '#24A1DE', name: 'تليجرام' },
  youtube: { icon: FaYoutube, color: '#FF0000', name: 'يوتيوب' },
  whatsapp: { icon: FaWhatsapp, color: '#25D366', name: 'واتساب' },
};

const statusMap = {
  published: {
    label: 'تم النشر',
    cls: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  },
  active: {
    label: 'نشط',
    cls: 'bg-teal-500/10 text-teal-700 dark:text-teal-400',
  },
  scheduled: {
    label: 'مجدول',
    cls: 'bg-teal-500/10 text-teal-700 dark:text-teal-400',
  },
  paused: {
    label: 'متوقف',
    cls: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  },
  failed: {
    label: 'فشل',
    cls: 'bg-red-500/10 text-red-700 dark:text-red-400',
  },
};

export default function LatestPostsTable({ posts = [] }) {
  return (
    <div className="w-full rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
        <div>
          <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
            آخر المنشورات
          </h2>
          <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
            أحدث المنشورات المجدولة والمنفذة عبر القنوات
          </p>
        </div>

        <Link
          href="/scheduling"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-body-sm font-semibold transition-colors self-start sm:self-auto"
        >
          <span>كل المنشورات</span>
          <HiOutlineArrowLeft className="text-[15px]" />
        </Link>
      </div>

      {/* Empty State or Table */}
      {posts.length === 0 ? (
        <div className="py-14 px-4 flex flex-col items-center justify-center text-center">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <HiOutlineDocumentText className="text-[22px]" />
          </div>
          <h3 className="text-body-md font-bold text-light-on-surface dark:text-dark-on-surface">
            لا توجد منشورات بعد
          </h3>
          <p className="text-body-sm text-light-outline dark:text-dark-outline max-w-sm mt-1 mb-4">
            ابدأ بإضافة أول منشور لجدولته ونشره تلقائياً على حساباتك المرتبطة.
          </p>
          <Link
            href="/scheduling?create=true"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-body-sm font-semibold transition-colors"
          >
            <HiPlus className="text-[17px]" />
            <span>إضافة منشور</span>
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-light-surface-container-low/70 dark:bg-dark-surface-container/60 text-light-outline dark:text-dark-outline text-label-md border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
                <th className="py-3 px-4 font-semibold w-[40%]">المنشور</th>
                <th className="py-3 px-4 font-semibold">المنصات</th>
                <th className="py-3 px-4 font-semibold">التوقيت</th>
                <th className="py-3 px-4 font-semibold">المعرّف</th>
                <th className="py-3 px-4 font-semibold">الحالة</th>
                <th className="py-3 px-4 text-left font-semibold">عرض</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/30">
              {posts.map((post) => {
                const platforms = Array.isArray(post.platforms) ? post.platforms : [];
                const st = statusMap[post.status] || statusMap.paused;

                return (
                  <tr
                    key={post.id}
                    className="hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/40 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="min-w-0">
                        <p className="font-semibold text-body-sm text-light-on-surface dark:text-dark-on-surface line-clamp-1">
                          {post.title || post.content?.slice(0, 65)}
                        </p>
                        {post.title && (
                          <p className="text-[12px] text-light-outline dark:text-dark-outline line-clamp-1 mt-0.5">
                            {post.content}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {platforms.map((p) => {
                          const cfg = platformBadgeStyles[p];
                          if (!cfg) return null;
                          const Icon = cfg.icon;
                          return (
                            <span key={p} title={cfg.name} className="inline-flex">
                              <Icon className="text-[16px]" style={{ color: cfg.color }} />
                            </span>
                          );
                        })}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {post.next_run_at || post.last_published_at || post.created_at || 'الآن'}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-label-sm text-light-outline dark:text-dark-outline">
                      #{post.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-label-sm font-semibold ${st.cls}`}
                      >
                        {st.label}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-left">
                      <Link
                        href="/scheduling"
                        title="عرض في الجدولة"
                        className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 inline-flex items-center justify-center transition-colors"
                      >
                        <HiOutlineArrowTopRightOnSquare className="text-[16px]" />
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