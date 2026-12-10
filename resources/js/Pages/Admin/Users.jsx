import { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import {
  HiOutlineUsers,
  HiOutlineUserPlus,
  HiOutlineShieldCheck,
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

  return (
    <>
      <Head title="الإدارة المركزية للمستخدمين" />
      <AppLayout>
        <div className="flex flex-col w-full space-y-space-xl">
          {/* Admin Hero Header */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-l from-slate-900 via-blue-950 to-indigo-950 text-white p-space-xl shadow-xl border border-blue-500/20">
            <div className="absolute -left-20 -top-20 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-space-lg">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/20">
                  <HiOutlineShieldCheck className="text-[16px]" />
                  لوحة التحكم المركزية للمدير
                </span>
                <h1 className="text-headline-lg font-black">إدارة حسابات المستخدمين والنظام</h1>
                <p className="text-body-sm text-slate-300 max-w-2xl">
                  إضافة حسابات المستخدمين، التحكم بالصلاحيات، مراقبة نشاط المنشورات والقنوات المربوطة لكل مستخدم عبر نفس الـ Workflow الموحد.
                </p>
              </div>

              <button
                type="button"
                onClick={openCreateModal}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-body-sm shadow-lg shadow-blue-600/30 transition-all shrink-0 self-start md:self-center"
              >
                <HiOutlineUserPlus className="text-[20px]" />
                <span>إضافة مستخدم جديد</span>
              </button>
            </div>
          </div>

          {/* System Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">
            <div className="p-space-lg rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-light-outline dark:text-dark-outline block">
                  إجمالي المستخدمين
                </span>
                <span className="text-3xl font-black mt-1 block">{overview.total_users ?? users.length}</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <HiOutlineUsers className="text-[24px]" />
              </div>
            </div>

            <div className="p-space-lg rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-light-outline dark:text-dark-outline block">
                  الحسابات النشطة
                </span>
                <span className="text-3xl font-black text-emerald-500 mt-1 block">
                  {overview.active_users ?? 0}
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <HiOutlineCheckCircle className="text-[24px]" />
              </div>
            </div>

            <div className="p-space-lg rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-light-outline dark:text-dark-outline block">
                  إجمالي المنشورات بالنظام
                </span>
                <span className="text-3xl font-black text-indigo-500 mt-1 block">
                  {overview.total_posts ?? 0}
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                <HiOutlinePaperAirplane className="text-[24px]" />
              </div>
            </div>

            <div className="p-space-lg rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-light-outline dark:text-dark-outline block">
                  القنوات المتصلة
                </span>
                <span className="text-3xl font-black text-amber-500 mt-1 block">
                  {overview.connected_channels ?? 0}
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <HiOutlineShare className="text-[24px]" />
              </div>
            </div>
          </div>

          {/* Users Table Card */}
          <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-2xl p-space-lg shadow-md border border-light-outline-variant/30 dark:border-dark-outline-variant/30 space-y-space-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-headline-sm font-bold">قائمة المستخدمين</h2>
                <p className="text-xs text-light-outline dark:text-dark-outline mt-0.5">
                  كل مستخدم يمتلك لوحة تحكمه المستقلة ومنشوراته وقنواته الخاصة
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <HiOutlineMagnifyingGlass className="absolute right-3 top-1/2 -translate-y-1/2 text-light-outline text-[18px]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="بحث بالاسم أو البريد..."
                  className="w-full pr-9 pl-3 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
              <table className="w-full text-right border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-light-surface-container dark:bg-dark-surface-container text-light-outline dark:text-dark-outline text-xs border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20">
                    <th className="py-3 px-4 font-bold">المستخدم</th>
                    <th className="py-3 px-4 font-bold">الدور</th>
                    <th className="py-3 px-4 font-bold">المنشورات</th>
                    <th className="py-3 px-4 font-bold">القنوات</th>
                    <th className="py-3 px-4 font-bold">الحالة</th>
                    <th className="py-3 px-4 text-left font-bold">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant/20 dark:divide-dark-outline-variant/20">
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-light-surface-container/50 dark:hover:bg-dark-surface-container/50 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-body-sm">{user.name}</span>
                          <span className="text-xs text-light-outline dark:text-dark-outline font-mono">
                            {user.email}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                            user.role === 'admin'
                              ? 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20'
                              : 'bg-slate-500/10 text-slate-500 dark:text-slate-300 border border-slate-500/20'
                          }`}
                        >
                          {user.role === 'admin' ? 'مدير النظام' : 'مستخدم'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-body-sm">{user.posts_count ?? 0}</td>
                      <td className="py-3.5 px-4 font-bold text-body-sm">
                        {user.social_accounts_count ?? 0}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                            user.is_active
                              ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                              : 'bg-red-500/10 text-red-500 border border-red-500/20'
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
                            className="p-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container hover:text-blue-500 transition-colors"
                          >
                            <HiOutlinePencilSquare className="text-[16px]" />
                          </button>
                          {user.id !== currentUserId && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleToggleActive(user)}
                                title={user.is_active ? 'إيقاف الحساب' : 'تفعيل الحساب'}
                                className={`p-2 rounded-xl transition-colors ${
                                  user.is_active
                                    ? 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20'
                                    : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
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
                                className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                              >
                                <HiOutlineTrash className="text-[16px]" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Create / Edit User Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <div className="relative w-full max-w-md rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shadow-2xl border border-light-outline-variant/30 dark:border-dark-outline-variant/30 z-10 overflow-hidden">
              <div className="flex items-center justify-between p-space-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20">
                <h3 className="text-headline-sm font-bold">
                  {editingUser ? 'تعديل حساب مستخدم' : 'إضافة مستخدم جديد'}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                >
                  <HiXMark className="text-[20px]" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-space-lg space-y-4">
                <div className="space-y-1">
                  <label className="text-body-sm font-bold block">الاسم الكامل</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-body-sm font-bold block">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-body-sm font-bold block">
                    {editingUser ? 'كلمة المرور (اتركها فارغة للإبقاء على الحالية)' : 'كلمة المرور'}
                  </label>
                  <input
                    type="password"
                    required={!editingUser}
                    minLength={6}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-body-sm font-bold block">الصلاحية</label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30"
                    >
                      <option value="user">مستخدم عادي</option>
                      <option value="admin">مدير النظام</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-body-sm font-bold block">حالة الحساب</label>
                    <select
                      value={form.is_active ? '1' : '0'}
                      onChange={(e) => setForm({ ...form, is_active: e.target.value === '1' })}
                      className="w-full px-3 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30"
                    >
                      <option value="1">نشط</option>
                      <option value="0">موقوف</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm font-bold"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-body-sm font-bold shadow-md disabled:opacity-50"
                  >
                    <HiOutlineCheck className="text-[18px]" />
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
