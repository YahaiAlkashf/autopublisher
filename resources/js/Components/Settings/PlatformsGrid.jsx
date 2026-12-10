import { useState } from 'react';
import PlatformCard from './PlatformCard';
import SystemSyncCard from './SystemSyncCard';
import ConnectPlatformModal from './ConnectPlatformModal';
import WhatsAppConnectModal from './WhatsAppConnectModal';
import { HiOutlineShare } from 'react-icons/hi2';

const defaultPlatforms = [
  { id: 'facebook', name: 'فيسبوك (Facebook)', sub: 'الصفحة الرسمية والمجموعات', color: '#1877F2' },
  { id: 'instagram', name: 'إنستجرام (Instagram)', sub: 'المنشورات والريلز', color: '#E4405F' },
  { id: 'telegram', name: 'تليجرام (Telegram)', sub: 'القنوات العامة والمجموعات', color: '#24A1DE' },
  { id: 'whatsapp', name: 'واتساب (WhatsApp Channel)', sub: 'ربط بالـ QR عبر Evolution API', color: '#25D366' },
  { id: 'youtube', name: 'يوتيوب (YouTube)', sub: 'المقاطع والمنتدى', color: '#FF0000' },
];

export default function PlatformsGrid({ accounts = [], onSaveAccount, onDisconnectAccount }) {
  const [activePlatformModal, setActivePlatformModal] = useState(null);
  const [activeAccountToEdit, setActiveAccountToEdit] = useState(null);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  const connectedCount = accounts.filter((a) => a.is_connected).length;
  const whatsappAccount = accounts.find((a) => a.platform === 'whatsapp');

  const handleOpenConnect = (platform, account) => {
    if (platform.id === 'whatsapp') {
      setIsWhatsAppModalOpen(true);
      return;
    }
    setActivePlatformModal(platform);
    setActiveAccountToEdit(account);
  };

  const handleSaveModal = (data) => {
    onSaveAccount(data);
    setActivePlatformModal(null);
    setActiveAccountToEdit(null);
  };

  return (
    <div className="flex flex-col gap-space-md">
      <div className="flex items-center justify-between flex-wrap gap-space-xs">
        <div className="flex items-center gap-2">
          <HiOutlineShare className="text-blue-500 text-[24px]" />
          <h2 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
            قنوات النشر المتزامنة (المنصات الخمس)
          </h2>
        </div>
        <span className="text-label-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
          {connectedCount} قنوات متصلة من أصل {defaultPlatforms.length}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-md">
        {defaultPlatforms.map((platform) => {
          const account = accounts.find((a) => a.platform === platform.id);
          return (
            <PlatformCard
              key={platform.id}
              platform={platform}
              account={account}
              onConnect={handleOpenConnect}
              onDisconnect={(id) => onDisconnectAccount(id, platform.id)}
            />
          );
        })}
        <SystemSyncCard connectedCount={connectedCount} totalCount={defaultPlatforms.length} />
      </div>

      <ConnectPlatformModal
        isOpen={!!activePlatformModal}
        platform={activePlatformModal}
        account={activeAccountToEdit}
        onClose={() => {
          setActivePlatformModal(null);
          setActiveAccountToEdit(null);
        }}
        onSave={handleSaveModal}
      />

      <WhatsAppConnectModal
        isOpen={isWhatsAppModalOpen}
        account={whatsappAccount}
        onClose={() => setIsWhatsAppModalOpen(false)}
      />
    </div>
  );
}
