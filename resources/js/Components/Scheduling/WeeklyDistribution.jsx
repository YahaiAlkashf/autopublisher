const DAYS = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
// JS getDay(): 0=Sun, 1=Mon, ..., 6=Sat -> map to Arabic Saturday-first index
const JS_DAY_TO_INDEX = { 6: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 };

export default function WeeklyDistribution({ posts = [] }) {
  const counts = [0, 0, 0, 0, 0, 0, 0];

  posts.forEach((post) => {
    const rawDate = post.next_run_at || post.last_published_at || post.created_at;
    if (!rawDate) return;
    const parsed = new Date(rawDate.replace(' ', 'T'));
    if (!Number.isNaN(parsed.getTime())) {
      const idx = JS_DAY_TO_INDEX[parsed.getDay()];
      if (idx !== undefined) counts[idx] += 1;
    }
  });

  const maxCount = Math.max(...counts, 1);

  return (
    <div className="h-full rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 p-5 flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between">
        <span className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
          توزيع المنشورات خلال الأسبوع
        </span>
        <span className="text-label-sm text-light-outline dark:text-dark-outline tabular-nums">
          {posts.length} منشور
        </span>
      </div>

      <div className="w-full flex items-end justify-between gap-2 h-20 pt-2">
        {DAYS.map((day, idx) => {
          const count = counts[idx];
          const heightPercent = count > 0 ? Math.max((count / maxCount) * 100, 14) : 6;
          return (
            <div key={day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div
                className={`w-full max-w-[32px] rounded-t-md transition-all ${
                  count > 0
                    ? 'bg-emerald-600 dark:bg-emerald-500'
                    : 'bg-light-surface-container dark:bg-dark-surface-container'
                }`}
                style={{ height: `${heightPercent}%` }}
                title={`${day}: ${count} منشور`}
              />
              <span className="text-[11px] text-light-outline dark:text-dark-outline">
                {day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}