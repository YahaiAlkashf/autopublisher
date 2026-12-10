import { useState } from 'react';
import { scheduledPostsData } from '../../data/schedulingData';
import ScheduledPostCard from './ScheduledPostCard';

const tabs = [
  { id: 'all', label: 'الكل', filter: () => true },
  { id: 'active', label: 'نشط ومجدول', filter: (p) => p.status === 'active' || p.status === 'scheduled' },
  { id: 'recurring', label: 'دوري متكرر', filter: (p) => p.status === 'active' },
  { id: 'paused', label: 'مؤقت', filter: (p) => p.status === 'paused' },
];

export default function ScheduledPostsList() {
  const [activeTab, setActiveTab] = useState('all');

  const activeTabCfg = tabs.find((t) => t.id === activeTab);
  const filtered = scheduledPostsData.filter(activeTabCfg.filter);

  return (
    <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-2xl p-space-lg shadow-md flex flex-col gap-space-md">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-tertiary text-[24px]">event_repeat</span>
          <div className="flex flex-col">
            <h3 className="font-serif text-headline-sm font-bold">المنشورات المجدولة والتلقائية</h3>
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              قائمة الانتظار الحية والأتمتة الدورية
            </span>
          </div>
        </div>
        <span className="px-space-xs py-0.5 rounded-full text-xs bg-light-surface-container dark:bg-dark-surface-container text-tertiary font-bold">
          {scheduledPostsData.length} مهام
        </span>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-light-surface-container dark:bg-dark-surface-container p-1 rounded-xl">
        {tabs.map((tab) => {
          const count = scheduledPostsData.filter(tab.filter).length;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-1 rounded-lg text-label-sm text-center transition-colors ${
                isActive
                  ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high font-bold'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Posts */}
      <div className="flex flex-col gap-space-md">
        {filtered.length === 0 ? (
          <div className="text-center py-space-xl text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            لا توجد منشورات في هذه الفئة حالياً
          </div>
        ) : (
          filtered.map((post) => <ScheduledPostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
}