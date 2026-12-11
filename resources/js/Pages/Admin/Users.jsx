import { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import {
  HiOutlineUsers,
  HiOutlineUserPlus,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineMagnifyingGlass,
  HiOutlineCheckCircle,
  HiOutlineNoSymbol,
  HiXMark,
  HiOutlineCheck,
  HiOutlinePaperAirplane,
  HiOutlineShare,
} from 'react-icons/hi2';

export default function Users({ users = [], overview = {} }) {
  const { auth } = usePage().props;
  const currentUserId = auth?.user?.id;

  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
    is_active: true,
  });
  const [submitting, setSubmitting] = useState(false);

  const openCreateModal = () => {
    setEditingUser(null);
    setForm({ name: '', email: '', password: '', role: 'user', is_active: true });
    setIsModalOpen(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setForm({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      is_active: Boolean(user.is_active),
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    if (editingUser) {
      router.patch(`/admin/users/${editingUser.id}`, form, {
        preserveScroll: true,
        onSuccess: () => {
          setIsModalOpen(false);
          setSubmitting(false);
        },
        onError: (errors) => {
          setSubmitting(false);
          alert(Object.values(errors)[0] || 'تعذر تحديث بيانات المستخدم.');
        },
      });
    } else {
      router.post('/admin/users', form, {
        preserveScroll: true,
        onSuccess: () => {
          setIsModalOpen(false);
          setSubmitting(false);
        },
        onError: (errors) => {
          setSubmitting(false);
          alert(Object.values(errors)[0] || 'تعذر إنشاء الحساب.');
        },
      });
    }
  };

  const handleToggleActive = (user) => {
    if (user.id === currentUserId) {
      alert('لا يمكنك تعطيل حسابك الحالي.');
      return;
    }
    router.patch(`/admin/users/${user.id}/toggle`, {}, { preserveScroll: true });
  };

  const handleDelete = (user) => {
    if (user.id === currentUserId) {
      alert('لا يمكنك حذف حسابك الحالي.');
      return;
    }
    if (confirm(`هل أنت متأكد من حذف حساب "${user.name}" وجميع بياناته؟`)) {
      router.delete(`/admin/users/${user.id}`, { preserveScroll: true });
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const statsCards = [
    {
      id: 'total',
      label: 'إجمالي المستخدمين',
      value: overview.total_users ?? users.length,
      icon: HiOutlineUsers,
      iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      valueColor: 'text-light-on-surface dark:text-dark-on-surface',
    },
    {
      id: 'active',
      label: 'الحسابات النشطة',
      value: overview.active_users ?? 0,
      icon: HiOutlineCheckCircle,
      iconBg: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      valueColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      id: 'posts',
      label: 'إجمالي المنشورات',
      value: overview.total_posts ?? 0,
      icon: HiOutlinePaperAirplane,
      iconBg: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
      valueColor: 'text-light-on-surface dark:text-dark-on-surface',
    },
    {
      id: 'channels',
      label: 'القنوات المتصلة',
      value: overview.connected_channels ?? 0,
      icon: HiOutlineShare,
      iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      valueColor: 'text-amber-600 dark:text-amber-400',
    },
  ];

  return (
    <>
      <Head title="إدارة المستخدمين" />
      <AppLayout>
        <div className="flex flex-col w-full gap-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-headline-md font-bold text-light-on-surface dark:text-dark-on-surface">
                إدارة المستخدمين
              </h1>
              <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
                إدارة الحسابات والصلاحيات ومتابعة نشاط المنشورات والقنوات
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-body-sm font-semibold transition-colors shrink-0"
            >
              <HiOutlineUserPlus className="text-[18px]" />
              <span>مستخدم جديد</span>
            </button>
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {statsCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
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

          {/* Users Table Card */}
          <div className="w-full rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 overflow-hidden">
            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
              <div>
                <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                  قائمة المستخدمين
                </h2>
                <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
                  كل حساب يمتلك بياناته ومنشوراته وقنواته الخاصة
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <HiOutlineMagnifyingGlass className="absolute right-3 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline text-[16px]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="بحث بالاسم أو البريد..."
                  className="w-full pr-9 pl-3 py-1.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container text-body-sm placeholder:text-light-outline dark:placeholder:text-dark-outline border border-light-outline-variant/50 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-light-surface-container-low/70 dark:bg-dark-surface-container/60 text-light-outline dark:text-dark-outline text-label-md border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
                    <th className="py-3 px-4 font-semibold">المستخدم</th>
                    <th className="py-3 px-4 font-semibold">الدور</th>
                    <th className="py-3 px-4 font-semibold">المنشورات</th>
                    <th className="py-3 px-4 font-semibold">القنوات</th>
                    <th className="py-3 px-4 font-semibold">الحالة</th>
                    <th className="py-3 px-4 text-left font-semibold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/30">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-body-sm text-light-outline dark:text-dark-outline">
                        لا توجد نتائج مطابقة للبحث.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((user) => (
                      <tr
                        key={user.id}
                        className="hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/40 transition-colors"
                      >
                        <td className="py-3.5 px-4">
                          <div className="flex flex-col">
                            <span className="font-semibold text-body-sm text-light-on-surface dark:text-dark-on-surface">
                              {user.name}
                            </span>
                            <span className="text-label-md text-light-outline dark:text-dark-outline font-mono">
                              {user.email}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-label-sm font-semibold ${
                              user.role === 'admin'
                                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                : 'bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant'
                            }`}
                          >
                            {user.role === 'admin' ? 'مدير النظام' : 'مستخدم'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-body-sm tabular-nums">
                          {user.posts_count ?? 0}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-body-sm tabular-nums">
                          {user.social_accounts_count ?? 0}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-label-sm font-semibold ${
                              user.is_active
                                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                : 'bg-red-500/10 text-red-700 dark:text-red-400'
                            }`}
                          >
                            {user.is_active ? 'نشط' : 'موقوف'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-left">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditModal(user)}
                              title="تعديل"
                              className="p-1.5 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 hover:bg-sky-500/20 transition-colors"
                            >
                              <HiOutlinePencilSquare className="text-[16px]" />
                            </button>
                            {user.id !== currentUserId && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleToggleActive(user)}
                                  title={user.is_active ? 'إيقاف الحساب' : 'تفعيل الحساب'}
                                  className={`p-1.5 rounded-lg transition-colors ${
                                    user.is_active
                                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20'
                                      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20'
                                  }`}
                                >
                                  {user.is_active ? (
                                    <HiOutlineNoSymbol className="text-[16px]" />
                                  ) : (
                                    <HiOutlineCheckCircle className="text-[16px]" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(user)}
                                  title="حذف الحساب"
                                  className="p-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 transition-colors"
                                >
                                  <HiOutlineTrash className="text-[16px]" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Create / Edit User Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="fixed inset-0 bg-black/50" onClick={() => setIsModalOpen(false)} />
            <div className="relative w-full max-w-md rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 z-10 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/40">
                <h3 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                  {editingUser ? 'تعديل حساب مستخدم' : 'إضافة مستخدم جديد'}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-lg text-light-outline dark:text-dark-outline hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                >
                  <HiXMark className="text-[19px]" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                <div className="space-y-1">
                  <label className="text-body-sm font-semibold block">الاسم الكامل</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-body-sm font-semibold block">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-body-sm font-semibold block">
                    {editingUser ? 'كلمة المرور (اتركها فارغة للإبقاء على الحالية)' : 'كلمة المرور'}
                  </label>
                  <input
                    type="password"
                    required={!editingUser}
                    minLength={6}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-body-sm font-semibold block">الصلاحية</label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none cursor-pointer"
                    >
                      <option value="user">مستخدم عادي</option>
                      <option value="admin">مدير النظام</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-body-sm font-semibold block">حالة الحساب</label>
                    <select
                      value={form.is_active ? '1' : '0'}
                      onChange={(e) => setForm({ ...form, is_active: e.target.value === '1' })}
                      className="w-full px-3 py-2 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 focus:border-emerald-500 focus:outline-none cursor-pointer"
                    >
                      <option value="1">نشط</option>
                      <option value="0">موقوف</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-body-sm font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-body-sm font-semibold transition-colors disabled:opacity-50"
                  >
                    <HiOutlineCheck className="text-[17px]" />
                    <span>{submitting ? 'جاري الحفظ...' : 'حفظ الحساب'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </AppLayout>
    </>
  );
}