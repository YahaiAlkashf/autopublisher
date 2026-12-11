import { useState, useEffect, useRef } from 'react';
import { router } from '@inertiajs/react';
import {
  HiXMark,
  HiOutlineQrCode,
  HiOutlineCheckCircle,
  HiOutlineArrowPath,
  HiOutlineMegaphone,
  HiOutlineCheck,
  HiOutlineDevicePhoneMobile,
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa6';

export default function WhatsAppConnectModal({ isOpen, account, onClose }) {
  const [step, setStep] = useState('loading'); // loading | qr | channel | error
  const [authTab, setAuthTab] = useState('qr'); // qr | pairing
  const [qrCode, setQrCode] = useState(null);
  const [phoneInput, setPhoneInput] = useState('');
  const [pairingCode, setPairingCode] = useState(null);
  const [isRequestingCode, setIsRequestingCode] = useState(false);
  const [channels, setChannels] = useState([]);
  const [channelInput, setChannelInput] = useState('');
  const [channelName, setChannelName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const statusPollRef = useRef(null);
  const qrRefreshRef = useRef(null);

  const stopTimers = () => {
    if (statusPollRef.current) {
      clearInterval(statusPollRef.current);
      statusPollRef.current = null;
    }
    if (qrRefreshRef.current) {
      clearInterval(qrRefreshRef.current);
      qrRefreshRef.current = null;
    }
  };

  const csrfToken = () =>
    document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

  const startConnect = async (forceReset = false) => {
    setStep('loading');
    setErrorMsg('');
    setPairingCode(null);
    stopTimers();

    try {
      const res = await fetch('/whatsapp/connect', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken(),
        },
        body: JSON.stringify({ reset: forceReset }),
      });
      const data = await res.json();

      if (!res.ok || data.error) {
        setErrorMsg(data.error || data.message || 'تعذر الاتصال بخادم الواتساب (GOWA).');
        setStep('error');
        return;
      }

      if (data.connected) {
        await fetchStatusAndChannels();
        return;
      }

      if (data.qrcode || data.state === 'INITIALIZING' || data.state === 'QRCODE' || data.state === 'STARTING') {
        if (data.qrcode) setQrCode(data.qrcode);
        setStep('qr');
        startTimers(true);
      } else {
        setErrorMsg('لم يتم استلام رمز QR من الخادم. اضغط إعادة تهيئة الجلسة.');
        setStep('error');
      }
    } catch {
      setErrorMsg('حدث خطأ في الاتصال بالخادم.');
      setStep('error');
    }
  };

  const refreshQrOnly = async () => {
    try {
      const res = await fetch('/whatsapp/refresh-qr', {
        headers: { Accept: 'application/json' },
      });
      const data = await res.json();
      if (data.connected) {
        await fetchStatusAndChannels();
        return;
      }
      if (data.qrcode) {
        setQrCode(data.qrcode);
      }
    } catch {
      // ignore transient error
    }
  };

  const handleRequestPairingCode = async (e) => {
    e.preventDefault();
    const cleaned = phoneInput.replace(/\D/g, '');
    if (cleaned.length < 10) {
      alert('يرجى إدخال رقم الهاتف بالصيغة الدولية بدون + (مثال: 201112678648)');
      return;
    }

    setPairingCode(null);
    setErrorMsg('');
    setIsRequestingCode(true);
    stopTimers();

    try {
      const res = await fetch('/whatsapp/connect', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken(),
        },
        body: JSON.stringify({ reset: true, phone: cleaned }),
      });
      const data = await res.json();

      if (data.connected) {
        await fetchStatusAndChannels();
        return;
      }

      const code = data.pairingCode || data.pair_code;
      if (code) {
        setPairingCode(code);
        startTimers(false); // فحص الحالة فقط بدون تحديث QR
      } else if (data.qrcode) {
        setQrCode(data.qrcode);
        setErrorMsg('لم يُرجع الخادم كود ربط بالهاتف، يمكنك مسح الـ QR أو المحاولة مجدداً.');
      } else {
        setErrorMsg(data.error || data.message || 'تعذر توليد كود الربط بالهاتف.');
      }
    } catch {
      setErrorMsg('حدث خطأ أثناء طلب كود الربط.');
    } finally {
      setIsRequestingCode(false);
    }
  };

  const fetchStatusAndChannels = async () => {
    try {
      const res = await fetch('/whatsapp/status', {
        headers: { Accept: 'application/json' },
      });
      const data = await res.json();

      if (data.connected) {
        stopTimers();
        setChannels(Array.isArray(data.channels) ? data.channels : []);
        if (account?.credentials?.channel_jid) {
          setChannelInput(account.credentials.channel_jid);
          setChannelName(account.account_name || '');
        }
        setStep('channel');
      } else if (data.qrcode) {
        setQrCode(data.qrcode);
      }
    } catch {
      // ignore transient poll error
    }
  };

  const startTimers = (includeQrRefresh = true) => {
    stopTimers();
    statusPollRef.current = setInterval(fetchStatusAndChannels, 3000);
    if (includeQrRefresh) {
      qrRefreshRef.current = setInterval(refreshQrOnly, 18000);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setAuthTab('qr');
      startConnect(false);
    } else {
      stopTimers();
    }
    return () => stopTimers();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSaveChannel = async (e) => {
    e.preventDefault();
    if (!channelInput.trim()) {
      alert('يرجى اختيار قناة أو إدخال رابط/معرّف قناة الواتساب.');
      return;
    }

    setIsSaving(true);
    setErrorMsg('');

    try {
      const res = await fetch('/whatsapp/channel', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken(),
        },
        body: JSON.stringify({
          channel_input: channelInput.trim(),
          channel_name: channelName.trim() || null,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || 'تعذر حفظ القناة.');
        setIsSaving(false);
        return;
      }

      setIsSaving(false);
      onClose();
      router.reload({ only: ['accounts'] });
    } catch {
      setErrorMsg('حدث خطأ أثناء حفظ القناة.');
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shadow-2xl border border-light-outline-variant/30 dark:border-dark-outline-variant/30 z-10 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-space-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
              <FaWhatsapp className="text-[24px]" />
            </div>
            <div>
              <h3 className="text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                ربط قناة الواتساب
              </h3>
              <p className="text-[12px] text-light-outline dark:text-dark-outline">
                اربط حسابك بالـ QR أو رقم الهاتف ثم حدد قناة النشر
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center text-light-outline dark:text-dark-outline"
          >
            <HiXMark className="text-[20px]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-space-lg">
          {step === 'loading' && (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-center">
              <HiOutlineArrowPath className="text-[36px] text-emerald-500 animate-spin" />
              <p className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                جاري تجهيز جلسة واتساب وتوليد رمز QR...
              </p>
            </div>
          )}

          {step === 'error' && (
            <div className="py-8 flex flex-col items-center justify-center gap-4 text-center">
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-body-sm font-semibold">
                {errorMsg}
              </div>
              <button
                type="button"
                onClick={() => startConnect(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-body-sm font-bold"
              >
                <HiOutlineArrowPath className="text-[18px]" />
                <span>إعادة تهيئة الجلسة</span>
              </button>
            </div>
          )}

          {step === 'qr' && (
            <div className="space-y-4">
              {/* Tabs: QR vs Phone Pairing */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('qr');
                    setErrorMsg('');
                    startTimers(true);
                  }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all ${
                    authTab === 'qr'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  <HiOutlineQrCode className="text-[16px]" />
                  <span>مسح رمز QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('pairing');
                    setErrorMsg('');
                    stopTimers();
                  }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all ${
                    authTab === 'pairing'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  <HiOutlineDevicePhoneMobile className="text-[16px]" />
                  <span>الربط برقم الهاتف (كود)</span>
                </button>
              </div>

              {authTab === 'qr' ? (
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="p-5 rounded-2xl bg-white shadow-md border border-slate-200">
                    {qrCode ? (
                      <img
                        src={qrCode.startsWith('data:') ? qrCode : `data:image/png;base64,${qrCode}`}
                        alt="WhatsApp QR Code"
                        className="w-64 h-64 object-contain"
                        style={{ imageRendering: 'pixelated' }}
                      />
                    ) : (
                      <div className="w-64 h-64 flex flex-col items-center justify-center gap-3 text-slate-500">
                        <HiOutlineArrowPath className="text-[40px] text-emerald-500 animate-spin" />
                        <span className="text-xs font-bold">جاري توليد رمز QR...</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                      واتساب &larr; الأجهزة المرتبطة &larr; ربط جهاز &larr; امسح الرمز
                    </p>
                    <p className="text-xs text-light-outline dark:text-dark-outline flex items-center justify-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      يتم تحديث رمز الـ QR تلقائياً كل 18 ثانية لضمان صلاحيته...
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={refreshQrOnly}
                      className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1"
                    >
                      <HiOutlineArrowPath className="text-[14px]" />
                      <span>تحديث QR الآن</span>
                    </button>
                    <span className="text-light-outline-variant">|</span>
                    <button
                      type="button"
                      onClick={() => startConnect(true)}
                      className="text-xs text-amber-600 dark:text-amber-400 font-bold hover:underline"
                    >
                      إعادة إنشاء الجلسة من جديد
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRequestPairingCode} className="space-y-4 py-2">
                  <div className="space-y-1.5">
                    <label className="text-body-sm font-bold block">
                      رقم الواتساب بالصيغة الدولية (بدون + أو أصفار بادئة)
                    </label>
                    <input
                      type="text"
                      required
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="مثال: 201112678648 أو 966501234567"
                      className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-emerald-500 focus:outline-none font-mono text-left"
                      dir="ltr"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isRequestingCode}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-body-sm font-bold transition-all disabled:opacity-50"
                  >
                    {isRequestingCode ? 'جاري توليد الكود...' : 'توليد كود الربط (8 أحرف)'}
                  </button>

                  {pairingCode && (
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                        أدخل هذا الكود في هاتفك (الأجهزة المرتبطة &larr; الربط برقم الهاتف):
                      </span>
                      <div className="text-2xl font-black font-mono tracking-widest text-light-on-surface dark:text-dark-on-surface select-all">
                        {pairingCode}
                      </div>
                    </div>
                  )}

                  {errorMsg && <p className="text-xs text-red-500 font-semibold">{errorMsg}</p>}
                </form>
              )}
            </div>
          )}

          {step === 'channel' && (
            <form onSubmit={handleSaveChannel} className="space-y-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-body-sm font-bold">
                <HiOutlineCheckCircle className="text-[20px] shrink-0" />
                <span>الرقم متصل بنجاح! اختر الآن قناة الواتساب المراد النشر بها.</span>
              </div>

              {channels.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-light-outline dark:text-dark-outline block">
                    القنوات المكتشفة على حسابك:
                  </label>
                  <div className="max-h-40 overflow-y-auto space-y-1.5">
                    {channels.map((ch) => (
                      <button
                        key={ch.jid}
                        type="button"
                        onClick={() => {
                          setChannelInput(ch.jid);
                          setChannelName(ch.name);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-xl border text-right transition-all ${
                          channelInput === ch.jid
                            ? 'bg-emerald-500/10 border-emerald-500 text-light-on-surface dark:text-dark-on-surface'
                            : 'bg-light-surface-container dark:bg-dark-surface-container border-transparent hover:border-light-outline-variant/40'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <HiOutlineMegaphone className="text-emerald-500 text-[18px] shrink-0" />
                          <div className="truncate">
                            <span className="text-body-sm font-bold block truncate">{ch.name}</span>
                            <span className="text-[11px] font-mono text-light-outline block truncate">
                              {ch.jid}
                            </span>
                          </div>
                        </div>
                        {channelInput === ch.jid && (
                          <HiOutlineCheckCircle className="text-emerald-500 text-[18px] shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface block">
                  معرّف قناة الواتساب (@newsletter)
                </label>
                <input
                  type="text"
                  required
                  value={channelInput}
                  onChange={(e) => setChannelInput(e.target.value)}
                  placeholder="مثال: 120363123456789012@newsletter"
                  className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-emerald-500 focus:outline-none font-mono"
                  dir="ltr"
                />
                <span className="text-[11px] text-light-outline dark:text-dark-outline block leading-relaxed">
                  أدخل معرّف القناة الذي ينتهي بـ <code className="font-mono text-emerald-500">@newsletter</code> (أو اخترها مباشرة من القائمة أعلاه).
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="text-body-sm font-bold text-light-on-surface dark:text-dark-on-surface block">
                  اسم القناة للعرض (اختياري)
                </label>
                <input
                  type="text"
                  value={channelName}
                  onChange={(e) => setChannelName(e.target.value)}
                  placeholder="مثال: قناة الأخبار والعروض الرسمية"
                  className="w-full px-4 py-2.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm border border-light-outline-variant/30 dark:border-dark-outline-variant/30 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              {errorMsg && <p className="text-xs text-red-500 font-semibold">{errorMsg}</p>}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-body-sm font-bold"
                >
                  إغلاق
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-body-sm font-bold shadow-md shadow-emerald-600/20 disabled:opacity-50"
                >
                  <HiOutlineCheck className="text-[18px]" />
                  <span>{isSaving ? 'جاري الحفظ...' : 'حفظ وربط القناة'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}