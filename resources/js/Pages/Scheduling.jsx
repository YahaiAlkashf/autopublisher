import { useState, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import ScheduledPostsTable from '../Components/Scheduling/ScheduledPostsTable';
import CreatePostModal from '../Components/Scheduling/CreatePostModal';
import WeeklyDistribution from '../Components/Scheduling/WeeklyDistribution';
import EmergencyHalt from '../Components/Scheduling/EmergencyHalt';
import {
  HiPlus,
  HiOutlinePaperAirplane,
  HiOutlineClock,
  HiOutlinePauseCircle,
  HiOutlineCheckCircle,
} from 'react-icons/hi2';

export default function Scheduling({ posts = [], accounts = [] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('create') === 'true') {
      setIsModalOpen(true);
    }

    const handleOpenModal = () => {
      setEditingPost(null);
      setIsModalOpen(true);
    };

    window.addEventListener('open-create-post-modal', handleOpenModal);
    return () => {
      window.removeEventListener('open-create-post-modal', handleOpenModal);
    };
  }, []);

  const handleOpenCreateModal = () => {
    setEditingPost(null);
    setIsModalOpen(true);
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setIsModalOpen(true);
  };

  const handleSavePost = (formData, isEdit) => {
    setIsSubmitting(true);

    if (isEdit && editingPost) {
      formData.append('_method', 'PUT');
      router.post(`/posts/${editingPost.id}`, formData, {
        forceFormData: true,
        onSuccess: () => {
          setIsModalOpen(false);
          setEditingPost(null);
          setIsSubmitting(false);
        },
        onError: (errors) => {
          setIsSubmitting(false);
          const firstError = Object.values(errors)[0] || 'حدث خطأ أثناء تحديث المنشور.';
          alert(firstError);
        },
      });
    } else {
      router.post('/posts', formData, {
        forceFormData: true,
        onSuccess: () => {
          setIsModalOpen(false);
          setIsSubmitting(false);
        },
        onError: (errors) => {
          setIsSubmitting(false);
          const firstError = Object.values(errors)[0] || 'حدث خطأ أثناء حفظ المنشور.';
          alert(firstError);
        },
      });
    }
  };

  const handleToggleStatus = (id) => {
    router.patch(`/posts/${id}/toggle`, {}, { preserveScroll: true });
  };

  const handlePublishNow = (id) => {
    router.patch(
      `/posts/${id}/publish-now`,
      {},
      {
        preserveScroll: true,
        onSuccess: () => {
          alert('تم تعيين المنشور للنشر الفوري بنجاح.');
        },
      }
    );
  };

  const handleDelete = (id) => {
    if (confirm('هل أنت متأكد من حذف هذا المنشور؟')) {
      router.delete(`/posts/${id}`, { preserveScroll: true });
    }
  };

  const handleEmergencyHalt = () => {
    const activePosts = posts.filter((p) => p.status === 'active');
    if (activePosts.length === 0) {
      alert('لا توجد منشورات نشطة حالياً لتجميدها.');
      return;
    }

    activePosts.forEach((post) => {
      router.patch(`/posts/${post.id}/toggle`, {}, { preserveScroll: true });
    });
  };

  const activeCount = posts.filter((p) => p.status === 'active' || p.status === 'scheduled').length;
  const pausedCount = posts.filter((p) => p.status === 'paused').length;
  const publishedCount = posts.filter((p) => p.status === 'published').length;

  const statsCards = [
    {
      label: 'إجمالي المنشورات',
      value: posts.length,
      icon: HiOutlinePaperAirplane,
      iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      valueColor: 'text-light-on-surface dark:text-dark-on-surface',
    },
    {
      label: 'المنشورات النشطة',
      value: activeCount,
      icon: HiOutlineClock,
      iconBg: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      valueColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'متوقفة مؤقتاً',
      value: pausedCount,
      icon: HiOutlinePauseCircle,
      iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      valueColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      label: 'تم النشر',
      value: publishedCount,
      icon: HiOutlineCheckCircle,
      iconBg: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
      valueColor: 'text-sky-600 dark:text-sky-400',
    },
  ];

  return (
    <>
      <Head title="الجدولة والمنشورات" />
      <AppLayout>
        <div className="flex flex-col w-full gap-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-headline-md font-bold text-light-on-surface dark:text-dark-on-surface">
                الجدولة والمنشورات
              </h1>
              <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
                إدارة ومتابعة المنشورات المجدولة والدورية عبر المنصات المرتبطة
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenCreateModal}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-body-sm font-semibold transition-colors shrink-0"
            >
              <HiPlus className="text-[18px]" />
              <span>منشور جديد</span>
            </button>
          </div>

          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statsCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="p-4 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 flex items-center justify-between gap-3"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-label-md text-light-outline dark:text-dark-outline truncate">
                      {card.label}
                    </span>
                    <span className={`text-headline-md font-bold tabular-nums ${card.valueColor}`}>
                      {card.value}
                    </span>
                  </div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
                  >
                    <Icon className="text-[22px]" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Full-Width Scheduled Posts Table */}
          <div className="w-full">
            <ScheduledPostsTable
              posts={posts}
              onToggleStatus={handleToggleStatus}
              onPublishNow={handlePublishNow}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </div>

          {/* Secondary Utilities Row (Below Table) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7">
              <WeeklyDistribution posts={posts} />
            </div>
            <div className="lg:col-span-5">
              <EmergencyHalt onHalt={handleEmergencyHalt} />
            </div>
          </div>
        </div>

        <CreatePostModal
          isOpen={isModalOpen}
          editingPost={editingPost}
          isSubmitting={isSubmitting}
          onClose={() => {
            setIsModalOpen(false);
            setEditingPost(null);
          }}
          onSubmit={handleSavePost}
        />
      </AppLayout>
    </>
  );
}