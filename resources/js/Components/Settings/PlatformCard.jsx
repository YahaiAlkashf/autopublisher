import { HiOutlineArrowPath, HiOutlineLinkSlash, HiPlusCircle, HiOutlinePencilSquare } from 'react-icons/hi2';
import { FaFacebook, FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';

const platformIcons = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  telegram: FaTelegram,
  whatsapp: FaWhatsapp,
  youtube: FaYoutube,
};

export default function PlatformCard({ platform, account, onConnect, onDisconnect }) {
  const isConnected = account && Boolean(account.is_connected);
  const IconComponent = platformIcons[platform.id] || FaFacebook;

  return (
    <div className="flex flex-col justify-between p-space-lg rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container-low hover:shadow-lg transition-all border border-light-outline-variant/30 dark:border-dark-outline-variant/30 shadow-sm relative overflow-hidden group">
      {!isConnected && (
        <div className="absolute -top-12 -left-12 w-28 h-28 bg-red-500/10 rounded-full blur-xl pointer-events-none" />
      )}

      <div className="flex flex-col gap-space-md z-10">
        <div className="flex items-start justify-between gap-space-xs">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs"
              style={{ backgroundColor: `${platform.color}15`, color: platform.color }}
            >
              <IconComponent className="text-[24px]" />
            </div>
            <div className="flex flex-col">
              <span className="text-body-md font-bold text-light-on-surface dark:text-dark-on-surface">
                {platform.name}
              </span>
              <span className="text-[12px] text-light-outline dark:text-dark-outline">
                {platform.sub}
              </span>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
              isConnected
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                : 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-500' : 'bg-red-500'}`}
            />
            {isConnected ? 'متصل' : 'غير متصل'}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/20 dark:border-dark-outline-variant/20">
          <span className="text-[11px] text-light-outline dark:text-dark-outline block mb-0.5 font-medium">
            الحساب المرتبط:
          </span>
          <p className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface truncate">
            {isConnected ? account.account_name : 'لم يتم ربط القناة بعد'}
          </p>
        </div>
      </div>

      <div className="mt-space-md pt-3 border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20 flex items-center justify-between z-10">
        <span
          className={`text-[11px] font-medium ${
            !isConnected ? 'text-red-500' : 'text-light-outline dark:text-dark-outline'
          }`}
        >
          {isConnected ? 'القناة جاهزة ومتصلة بالأتمتة' : 'بحاجة لإتمام الربط'}
        </span>

        {isConnected ? (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onConnect(platform, account)}
              title="تعديل بيانات الربط"
              className="p-1.5 rounded-xl hover:bg-light-surface-container dark:hover:bg-dark-surface-container text-light-outline dark:text-dark-outline hover:text-blue-600 transition-colors"
            >
              <HiOutlinePencilSquare className="text-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => onDisconnect(account.id)}
              title="فصل الحساب"
              className="p-1.5 rounded-xl text-light-outline dark:text-dark-outline hover:text-red-600 hover:bg-red-500/10 transition-colors"
            >
              <HiOutlineLinkSlash className="text-[18px]" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onConnect(platform, null)}
            className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all text-body-sm font-bold flex items-center gap-1.5 shadow-sm"
          >
            <HiPlusCircle className="text-[16px]" />
            <span>ربط القناة</span>
          </button>
        )}
      </div>
    </div>
  );
}
