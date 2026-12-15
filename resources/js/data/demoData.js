export const demoPosts = [
  {
    id: 1,
    status: 'active',
    statusLabel: 'نشط • متكرر كل يوم',
    statusColor: 'emerald',
    category: 'تسويق رقمي',
    timing: 'اليوم 04:30 م',
    content:
      'أفضل 5 استراتيجيات لزيادة معدل التفاعل والوصول الطبيعي على منصات التواصل الاجتماعي في 2025...',
    platforms: ['facebook', 'instagram', 'telegram', 'whatsapp'],
  },
  {
    id: 2,
    status: 'scheduled',
    statusLabel: 'مجدول لمرة واحدة',
    statusColor: 'blue',
    category: 'عروض وحملات',
    timing: 'غداً 10:00 ص',
    content:
      'استفد من خصم حصري يصل إلى 30% على جميع باقاتنا السنوية لفترة محدودة! استخدم كود الخصم PROMO30.',
    platforms: ['facebook', 'telegram', 'youtube'],
  },
  {
    id: 3,
    status: 'paused',
    statusLabel: 'متوقف مؤقتاً',
    statusColor: 'amber',
    category: 'صناعة المحتوى',
    timing: 'بانتظار استئناف الجدولة',
    content:
      'كيف تكتب عنواناً جذاباً لمقالاتك ومنشوراتك التسويقية يلفت الانتباه ويحفز القراءة والتفاعل؟',
    platforms: ['whatsapp', 'instagram'],
  },
  {
    id: 4,
    status: 'published',
    statusLabel: 'تم النشر بنجاح',
    statusColor: 'sky',
    category: 'تقارير وتحليلات',
    timing: 'أمس 08:15 م',
    content: 'تقرير ملخص: أبرز اتجاهات الذكاء الاصطناعي في التسويق الرقمي وإدارة الحملات...',
    platforms: ['facebook', 'instagram', 'youtube'],
    stats: { views: 1420, shares: 88 },
  },
];

export const demoPlatforms = [
  { id: 'facebook', label: 'فيسبوك', sub: 'الصفحة الرسمية', color: '#1877F2' },
  { id: 'instagram', label: 'إنستجرام', sub: 'منشور + قصص', color: '#E4405F' },
  { id: 'telegram', label: 'تليجرام', sub: 'القناة العامة', color: '#24A1DE' },
  { id: 'whatsapp', label: 'واتساب', sub: 'قنوات التحديث', color: '#25D366' },
  { id: 'youtube', label: 'يوتيوب', sub: 'الفيديوهات و Shorts', color: '#FF0000' },
];

export const weeklyDistribution = [
  { day: 'أحد', height: 60, highlight: false },
  { day: 'اثنين', height: 85, highlight: false },
  { day: 'ثلاثاء', height: 100, highlight: true },
  { day: 'أربعاء', height: 70, highlight: false },
  { day: 'خميس', height: 90, highlight: false },
  { day: 'جمعة', height: 35, highlight: false },
  { day: 'سبت', height: 45, highlight: false },
];
