import { useState, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import ScheduledPostsTable from '../Components/Scheduling/ScheduledPostsTable';
import CreatePostModal from '../Components/Scheduling/CreatePostModal';
import WeeklyDistribution from '../Components/Scheduling/WeeklyDistribution';
import EmergencyHalt from '../Components/Scheduling/EmergencyHalt';
import {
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
          alert('تم تعيين المنشور للنشر الفوري الآن بنجاح.');
        },
      }
    );
  };

  const handleDelete = (id) => {
    if (confirm('هل أنت متأكد من رغبتك في حذف هذا المنشور من طابور الجدولة؟')) {
      router.delete(`/posts/${id}`, { preserveScroll: true });
    }
  };

  const handleEmergencyHalt = () => {
    // Pauses all active posts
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

  return (
    <>
      <Head title="جدولة وإدارة المحتوى الرقمي" />
      <AppLayout>
        <div className="flex flex-col w-full gap-space-xl">
        
        

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
            <div className="p-space-md rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <HiOutlinePaperAirplane className="text-[20px]" />
              </div>
              <div>
                <span className="text-[11px] text-light-outline dark:text-dark-outline font-semibold block">
                  إجمالي المنشورات
                </span>
                <span className="text-headline-sm font-black text-light-on-surface dark:text-dark-on-surface">
                  {posts.length}
                </span>
              </div>
            </div>

            <div className="p-space-md rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <HiOutlineClock className="text-[20px]" />
              </div>
              <div>
                <span className="text-[11px] text-light-outline dark:text-dark-outline font-semibold block">
                  المنشورات النشطة
                </span>
                <span className="text-headline-sm font-black text-emerald-600 dark:text-emerald-400">
                  {activeCount}
                </span>
              </div>
            </div>

            <div className="p-space-md rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <HiOutlinePauseCircle className="text-[20px]" />
              </div>
              <div>
                <span className="text-[11px] text-light-outline dark:text-dark-outline font-semibold block">
                  متوقفة مؤقتاً
                </span>
                <span className="text-headline-sm font-black text-amber-600 dark:text-amber-400">
                  {pausedCount}
                </span>
              </div>
            </div>

            <div className="p-space-md rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                <HiOutlineCheckCircle className="text-[20px]" />
              </div>
              <div>
                <span className="text-[11px] text-light-outline dark:text-dark-outline font-semibold block">
                  منشورات مكتملة
                </span>
                <span className="text-headline-sm font-black text-purple-600 dark:text-purple-400">
                  {publishedCount}
                </span>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-xl items-start">
            {/* Scheduled Posts Table */}
            <div className="xl:col-span-8 flex flex-col gap-space-lg">
              <ScheduledPostsTable
                posts={posts}
                onToggleStatus={handleToggleStatus}
                onPublishNow={handlePublishNow}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </div>

            {/* Side Widgets */}
            <aside className="xl:col-span-4 flex flex-col gap-space-lg">
              <WeeklyDistribution posts={posts} />
              <EmergencyHalt onHalt={handleEmergencyHalt} />
            </aside>
          </div>
        </div>

        {/* Modal for adding/editing post */}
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
