import { Head, Link, useForm } from '@inertiajs/react';
import {
  HiSparkles,
  HiOutlineEnvelope,
  HiOutlineLockClosed,
  HiArrowLeftOnRectangle,
} from 'react-icons/hi2';

export default function Login({ status, canResetPassword }) {
  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('login'), {
      onFinish: () => reset('password'),
    });
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-4 relative overflow-hidden"
    >
      <Head title="تسجيل الدخول | AutoPublisher" />

      {/* Decorative background glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-600/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

      <div className="w-full max-w-md z-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-xl shadow-blue-600/30 mb-4">
            <HiSparkles className="text-[32px]" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">AutoPublisher</h1>
          <p className="text-slate-400 text-sm mt-1">
            منصة الأتمتة والنشر الذكي متعددة القنوات
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-7 shadow-2xl">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white">تسجيل الدخول</h2>
            <p className="text-slate-400 text-xs mt-1">
              أدخل بيانات حسابك للوصول إلى لوحة التحكم والجدولة
            </p>
          </div>

          {status && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              {status}
            </div>
          )}

          <form onSubmit={submit} className="space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm font-bold text-slate-200">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <HiOutlineEnvelope className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={data.email}
                  autoComplete="username"
                  autoFocus
                  required
                  placeholder="name@company.com"
                  onChange={(e) => setData('email', e.target.value)}
                  className="w-full pr-10 pl-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-400 font-medium mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-bold text-slate-200">
                  كلمة المرور
                </label>
                {canResetPassword && (
                  <Link
                    href={route('password.request')}
                    className="text-xs text-blue-400 hover:text-blue-300 font-medium"
                  >
                    نسيت كلمة المرور؟
                  </Link>
                )}
              </div>
              <div className="relative">
                <HiOutlineLockClosed className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]" />
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={data.password}
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  onChange={(e) => setData('password', e.target.value)}
                  className="w-full pr-10 pl-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>
              {errors.password && (
                <p className="text-xs text-red-400 font-medium mt-1">{errors.password}</p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="remember"
                  checked={data.remember}
                  onChange={(e) => setData('remember', e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-950 border-slate-700 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs text-slate-300 font-medium">تذكرني على هذا الجهاز</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all disabled:opacity-50"
            >
              <HiArrowLeftOnRectangle className="text-[20px]" />
              <span>{processing ? 'جاري تسجيل الدخول...' : 'دخول إلى لوحة التحكم'}</span>
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-800 text-center">
            <p className="text-[11px] text-slate-500">
              يتم إنشاء الحسابات وإدارتها حصرياً عبر مدير النظام
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
