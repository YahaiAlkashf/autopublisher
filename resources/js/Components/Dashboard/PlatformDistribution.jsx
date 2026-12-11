const PLATFORMS = [
  { id: 'facebook', name: 'فيسبوك', color: '#1877F2' },
  { id: 'instagram', name: 'إنستجرام', color: '#E4405F' },
  { id: 'telegram', name: 'تليجرام', color: '#24A1DE' },
  { id: 'whatsapp', name: 'واتساب', color: '#25D366' },
  { id: 'youtube', name: 'يوتيوب', color: '#FF0000' },
];

const RADIUS = 38;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function PlatformDistribution({ platformAccounts = [], posts = [] }) {
  const connectedSet = new Set(
    platformAccounts.filter((a) => a.is_connected).map((a) => a.platform)
  );

  const counts = {};
  PLATFORMS.forEach((p) => {
    counts[p.id] = 0;
  });

  if (Array.isArray(posts)) {
    posts.forEach((post) => {
      if (Array.isArray(post.platforms)) {
        post.platforms.forEach((p) => {
          if (counts[p] !== undefined) counts[p] += 1;
        });
      }
    });
  }

  const totalAssignments = Object.values(counts).reduce((sum, n) => sum + n, 0);

  let cumulativeOffset = 0;
  const segments = PLATFORMS.map((p) => {
    const count = counts[p.id];
    const percent = totalAssignments > 0 ? Math.round((count / totalAssignments) * 100) : 0;
    const strokeLength = totalAssignments > 0 ? (count / totalAssignments) * CIRCUMFERENCE : 0;
    const offset = -cumulativeOffset;
    cumulativeOffset += strokeLength;

    return {
      ...p,
      count,
      percent,
      strokeLength,
      offset,
      isConnected: connectedSet.has(p.id),
    };
  });

  return (
    <div className="h-full rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 p-5 flex flex-col justify-between gap-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
            توزيع المنصات
          </h2>
          <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
            نسبة النشر وحالة الاتصال
          </p>
        </div>
        <span className="text-label-sm px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold tabular-nums">
          {connectedSet.size} / 5 متصلة
        </span>
      </div>

      {/* Dynamic Donut Chart */}
      <div className="relative flex items-center justify-center my-1">
        <svg className="w-40 h-40 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="transparent"
            className="stroke-light-surface-container dark:stroke-dark-surface-container-high"
            strokeWidth="11"
          />
          {totalAssignments > 0 &&
            segments.map((seg) =>
              seg.strokeLength > 0 ? (
                <circle
                  key={seg.id}
                  cx="50"
                  cy="50"
                  r={RADIUS}
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth="11"
                  strokeDasharray={`${seg.strokeLength} ${CIRCUMFERENCE}`}
                  strokeDashoffset={seg.offset}
                />
              ) : null
            )}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-headline-md font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {totalAssignments}
          </span>
          <span className="text-[11px] text-light-outline dark:text-dark-outline">
            عملية نشر
          </span>
        </div>
      </div>

      {/* Platform Breakdown List */}
      <div className="space-y-1.5">
        {segments.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between text-body-sm py-1.5 px-2 rounded-lg hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: p.color }}
              />
              <span className="font-medium text-light-on-surface dark:text-dark-on-surface">
                {p.name}
              </span>
              {p.isConnected && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                  متصل
                </span>
              )}
            </div>
            <div className="flex items-center gap-2.5 tabular-nums">
              <span className="text-label-sm text-light-outline dark:text-dark-outline">
                {p.count} منشور
              </span>
              <span className="font-semibold text-light-on-surface dark:text-dark-on-surface w-9 text-left">
                {p.percent}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}