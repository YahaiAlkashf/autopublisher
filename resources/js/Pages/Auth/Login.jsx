import { Head, Link, useForm } from '@inertiajs/react';
import {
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
      className="min-h-screen flex items-center justify-center bg-light-surface dark:bg-dark-surface p-4"
    >
      <Head title="تسجيل الدخول | AutoPublisher" />

      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-7">
          <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xl mb-3">
            A
          </div>
          <h1 className="text-headline-md font-bold text-light-on-surface dark:text-dark-on-surface">
            AutoPublisher
          </h1>
          <p className="text-body-sm text-light-outline dark:text-dark-outline mt-0.5">
            إدارة وجدولة نشر المحتوى عبر المنصات
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 p-6 sm:p-7">
          <div className="mb-5">
            <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
              تسجيل الدخول
            </h2>
            <p className="text-label-md text-light-outline dark:text-dark-outline mt-1">
              أدخل بيانات حسابك للوصول إلى لوحة التحكم
            </p>
          </div>

          {status && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-body-sm font-medium">
              {status}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                البريد الإلكتروني
              </label>
              <div className="relative">
                <HiOutlineEnvelope className="absolute right-3.5 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline text-[18px]" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={data.email}
                  autoComplete="username"
                  autoFocus
                  required
                  placeholder="name@example.com"
                  onChange={(e) => setData('email', e.target.value)}
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline text-body-sm focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              {errors.email && (
                <p className="text-label-md text-red-600 dark:text-red-400 font-medium mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface"
                >
                  كلمة المرور
                </label>
                {canResetPassword && (
                  <Link
                    href={route('password.request')}
                    className="text-label-md text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
                  >
                    نسيت كلمة المرور؟
                  </Link>
                )}
              </div>
              <div className="relative">
                <HiOutlineLockClosed className="absolute right-3.5 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline text-[18px]" />
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={data.password}
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  onChange={(e) => setData('password', e.target.value)}
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/50 text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline text-body-sm focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              {errors.password && (
                <p className="text-label-md text-red-600 dark:text-red-400 font-medium mt-1">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="remember"
                  checked={data.remember}
                  onChange={(e) => setData('remember', e.target.checked)}
                  className="w-4 h-4 rounded border-light-outline-variant accent-emerald-600 cursor-pointer"
                />
                <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  تذكرني على هذا الجهاز
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-body-sm transition-colors disabled:opacity-50 mt-2"
            >
              <HiArrowLeftOnRectangle className="text-[18px]" />
              <span>{processing ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}</span>
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/40 text-center">
            <p className="text-label-md text-light-outline dark:text-dark-outline">
              تتم إدارة الحسابات والصلاحيات من خلال مدير النظام
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}