import { HiOutlineBolt } from 'react-icons/hi2';

export default function SystemSyncCard() {
  return (
    <div className="flex flex-col justify-between p-space-lg rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg relative overflow-hidden">
      <div className="flex flex-col gap-space-sm z-10">
        <div className="flex items-center gap-2">
          <HiOutlineBolt className="text-amber-300 text-[20px]" />
          <span className="text-[12px] font-bold tracking-wide text-blue-100">
            أداء المزامنة والربط المباشر
          </span>
        </div>
        <h4 className="text-headline-sm font-black">جاهزية الإرسال ٩٨.٥٪</h4>
        <p className="text-body-sm text-blue-100/90 leading-relaxed">
          كافة منافذ API المشفرة تعمل بدون تأخير وفق المعايير السحابية العالمية للأتمتة وحماية الحسابات.
        </p>
      </div>

      <div className="mt-space-md z-10">
        <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden flex p-0.5">
          <div className="bg-white h-full rounded-full" style={{ width: '85%' }} />
          <div className="bg-amber-400 h-full rounded-full ml-1" style={{ width: '15%' }} />
        </div>
        <div className="flex items-center justify-between text-[11px] font-bold text-blue-100 mt-2">
          <span>٤ قنوات تعمل بكفاءة تامة</span>
          <span>١ قناة بحاجة لتحديث الرمز</span>
        </div>
      </div>
    </div>
  );
}
