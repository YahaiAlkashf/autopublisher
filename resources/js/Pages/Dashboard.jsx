import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import StatsCards from '../Components/Dashboard/StatsCards';
import WeeklyActivityChart from '../Components/Dashboard/WeeklyActivityChart';
import PlatformDistribution from '../Components/Dashboard/PlatformDistribution';
import LatestPostsTable from '../Components/Dashboard/LatestPostsTable';
import { HiPlusCircle, HiOutlineCog6Tooth, HiOutlineBolt } from 'react-icons/hi2';

export default function Dashboard({
  stats = {},
  chartData = [],
  recentLogs = [],
  latestPosts = [],
  platformAccounts = [],
}) {
  return (
    <>
      <Head title="لوحة التحكم الرئيسية" />
      <AppLayout>
        <div className="flex flex-col w-full space-y-space-xl">
          {/* Hero Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-slate-900 via-slate-900 to-blue-950 text-white p-space-xl shadow-xl border border-blue-500/20">
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-space-lg">
              <div className="space-y-space-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-label-sm font-bold border border-emerald-400/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    نظام الأتمتة متصل ويعمل بكفاءة
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300 text-label-sm font-semibold border border-blue-400/20">
                    <HiOutlineBolt className="text-[14px]" />
                    مزامنة n8n + Evolution API
                  </span>
                </div>
                <h1 className="text-headline-lg font-black tracking-tight">
                  لوحة التحكم وإحصاءات النشر
                </h1>
                <p className="text-body-sm text-slate-300 max-w-2xl leading-relaxed">
                  نظرة شاملة على أداء النشر المؤتمت لحسابك عبر قنوات التواصل الاجتماعي. أنشئ منشوراتك، جدولها، وتابع حالة الإرسال لحظياً.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
                <Link
                  href="/scheduling?create=true"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all text-body-sm font-bold shadow-lg shadow-blue-600/30"
                >
                  <HiPlusCircle className="text-[20px]" />
                  <span>إضافة منشور جديد</span>
                </Link>

                <Link
                  href="/settings"
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all text-body-sm font-bold border border-white/10"
                >
                  <HiOutlineCog6Tooth className="text-[18px]" />
                  <span>ربط القنوات</span>
                </Link>
              </div>
            </div>
          </div>

          {/* KPI Cards */}
          <StatsCards stats={stats} />

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
            <div className="lg:col-span-8">
              <WeeklyActivityChart chartData={chartData} />
            </div>
            <div className="lg:col-span-4">
              <PlatformDistribution platformAccounts={platformAccounts} />
            </div>
          </div>

          {/* Latest Posts */}
          <LatestPostsTable posts={latestPosts} recentLogs={recentLogs} />
        </div>
      </AppLayout>
    </>
  );
}
