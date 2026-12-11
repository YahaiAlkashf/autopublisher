import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import StatsCards from '../Components/Dashboard/StatsCards';
import WeeklyActivityChart from '../Components/Dashboard/WeeklyActivityChart';
import PlatformDistribution from '../Components/Dashboard/PlatformDistribution';
import LatestPostsTable from '../Components/Dashboard/LatestPostsTable';
import { HiPlus } from 'react-icons/hi2';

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
        <div className="flex flex-col w-full gap-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-headline-md font-bold text-light-on-surface dark:text-dark-on-surface">
                لوحة التحكم
              </h1>
              <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
                ملخص المنشورات وحالة القنوات المرتبطة
              </p>
            </div>

            <Link
              href="/scheduling?create=true"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-body-sm font-semibold transition-colors shrink-0"
            >
              <HiPlus className="text-[18px]" />
              <span>منشور جديد</span>
            </Link>
          </div>

          {/* KPI Cards */}
          <StatsCards stats={stats} platformAccounts={platformAccounts} />

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-8">
              <WeeklyActivityChart chartData={chartData} posts={latestPosts} />
            </div>
            <div className="lg:col-span-4">
              <PlatformDistribution platformAccounts={platformAccounts} posts={latestPosts} />
            </div>
          </div>

          {/* Latest Posts Table */}
          <LatestPostsTable posts={latestPosts} recentLogs={recentLogs} />
        </div>
      </AppLayout>
    </>
  );
}