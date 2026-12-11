const ARABIC_DAYS = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
const JS_DAY_TO_INDEX = { 6: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 };

function normalizeChartData(chartData, posts) {
  if (Array.isArray(chartData) && chartData.length > 0) {
    return chartData.map((item) => {
      const published = Number(item.published ?? item.success ?? item.count ?? item.total ?? 0);
      const scheduled = Number(item.scheduled ?? item.pending ?? item.active ?? 0);
      return {
        label: item.day || item.label || item.date || '-',
        published,
        scheduled,
        total: published + scheduled,
      };
    });
  }

  const buckets = ARABIC_DAYS.map((day) => ({
    label: day,
    published: 0,
    scheduled: 0,
    total: 0,
  }));

  if (Array.isArray(posts)) {
    posts.forEach((post) => {
      const rawDate = post.last_published_at || post.next_run_at || post.created_at;
      if (!rawDate) return;
      const d = new Date(String(rawDate).replace(' ', 'T'));
      if (Number.isNaN(d.getTime())) return;
      const idx = JS_DAY_TO_INDEX[d.getDay()];
      if (idx === undefined) return;

      if (post.status === 'published') {
        buckets[idx].published += 1;
      } else {
        buckets[idx].scheduled += 1;
      }
      buckets[idx].total += 1;
    });
  }

  return buckets;
}

export default function WeeklyActivityChart({ chartData = [], posts = [] }) {
  const data = normalizeChartData(chartData, posts);
  const totalActivity = data.reduce((sum, item) => sum + item.total, 0);
  const maxVal = Math.max(...data.map((d) => Math.max(d.published, d.scheduled, d.total)), 1);

  const busiestDay =
    totalActivity > 0
      ? data.reduce((best, cur) => (cur.total > best.total ? cur : best), data[0])
      : null;

  return (
    <div className="h-full rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 p-5 flex flex-col justify-between gap-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
            نشاط النشر الأسبوعي
          </h2>
          <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
            توزيع المنشورات المنفذة والمجدولة خلال الأسبوع
          </p>
        </div>

        <div className="flex items-center gap-4 text-label-sm">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 dark:bg-emerald-500" />
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              تم النشر
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" />
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              مجدول / نشط
            </span>
          </div>
        </div>
      </div>

      {/* Chart Area */}
      {totalActivity === 0 ? (
        <div className="h-56 flex items-center justify-center rounded-xl border border-dashed border-light-outline-variant/50 dark:border-dark-outline-variant/40 text-body-sm text-light-outline dark:text-dark-outline">
          لا يوجد نشاط نشر مسجّل بعد لعرضه في الرسم البياني.
        </div>
      ) : (
        <div className="w-full h-56 flex items-end justify-between gap-2 sm:gap-4 px-2 pt-4">
          {data.map((item) => {
            const pubHeight = item.published > 0 ? Math.max((item.published / maxVal) * 100, 8) : 0;
            const schHeight = item.scheduled > 0 ? Math.max((item.scheduled / maxVal) * 100, 8) : 0;

            return (
              <div key={item.label} className="flex-1 flex flex-col items-center justify-end gap-2 h-full">
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  <div
                    className="w-3.5 sm:w-5 rounded-t-md bg-emerald-600 dark:bg-emerald-500 transition-all"
                    style={{ height: `${pubHeight}%` }}
                    title={`${item.label} — تم النشر: ${item.published}`}
                  />
                  {item.scheduled > 0 && (
                    <div
                      className="w-3.5 sm:w-5 rounded-t-md bg-amber-500 transition-all"
                      style={{ height: `${schHeight}%` }}
                      title={`${item.label} — مجدول: ${item.scheduled}`}
                    />
                  )}
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.label}
                  </span>
                  <span className="text-[10px] text-light-outline dark:text-dark-outline tabular-nums">
                    {item.total}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Real Footer Summary */}
      <div className="pt-3 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/30 flex items-center justify-between text-label-md text-light-outline dark:text-dark-outline">
        <span>
          {busiestDay
            ? `أكثر الأيام نشاطاً: ${busiestDay.label} (${busiestDay.total} منشور)`
            : 'سيظهر ملخص النشاط تلقائياً عند إضافة منشورات'}
        </span>
        <span className="font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
          الإجمالي: {totalActivity}
        </span>
      </div>
    </div>
  );
}