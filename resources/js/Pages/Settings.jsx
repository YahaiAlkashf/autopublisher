import { Head, router } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import PlatformsGrid from '../Components/Settings/PlatformsGrid';
import AutomationSettings from '../Components/Settings/AutomationSettings';

export default function Settings({ setting, accounts = [] }) {
  const handleSaveAccount = (accountData) => {
    router.post('/social-accounts', accountData, {
      preserveScroll: true,
      onSuccess: () => {
        alert('تم حفظ وتحديث اتصال القناة بنجاح.');
      },
      onError: (errors) => {
        const firstError = Object.values(errors)[0] || 'حدث خطأ أثناء حفظ اتصال المنصة.';
        alert(firstError);
      },
    });
  };

  const handleDisconnectAccount = async (accountId, platformId) => {
    if (!confirm('هل أنت متأكد من رغبتك في فصل هذا الحساب وإلغاء ارتباطه؟')) {
      return;
    }

    if (platformId === 'whatsapp') {
      const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
      await fetch('/whatsapp/disconnect', {
        method: 'DELETE',
        headers: {
          Accept: 'application/json',
          'X-CSRF-TOKEN': csrf,
        },
      });
      router.reload({ only: ['accounts'] });
      return;
    }

    router.delete(`/social-accounts/${accountId}`, {
      preserveScroll: true,
      onSuccess: () => {
        alert('تم فصل الحساب بنجاح.');
      },
    });
  };

  const handleSaveSettings = (settingsData) => {
    router.post('/settings', settingsData, {
      preserveScroll: true,
      onSuccess: () => {
        alert('تم حفظ إعدادات النظام بنجاح.');
      },
      onError: (errors) => {
        const firstError = Object.values(errors)[0] || 'حدث خطأ أثناء حفظ الإعدادات.';
        alert(firstError);
      },
    });
  };

  const handleRegenerateSecret = () => {
    if (confirm('هل أنت متأكد من رغبتك في توليد رمز سري جديد؟ سيحتاج n8n وأي سير عمل مرتبط لتحديث الرمز الجديد.')) {
      router.post(
        '/settings',
        {
          timezone: setting?.timezone || 'Africa/Cairo',
          notify_on_publish: setting?.notify_on_publish ?? true,
          regenerate_secret: true,
        },
        {
          preserveScroll: true,
          onSuccess: () => {
            alert('تم توليد وتحديث الرمز السري بنجاح.');
          },
        }
      );
    }
  };

  return (
    <>
      <Head title="إعدادات المنصات والنظام" />
      <AppLayout>
        <div className="flex flex-col w-full gap-space-xl">
    
          <PlatformsGrid
            accounts={accounts}
            onSaveAccount={handleSaveAccount}
            onDisconnectAccount={handleDisconnectAccount}
          />
          {/* <AutomationSettings
            setting={setting}
            onSaveSettings={handleSaveSettings}
            onRegenerateSecret={handleRegenerateSecret}
          /> */}
        </div>
      </AppLayout>
    </>
  );
}
