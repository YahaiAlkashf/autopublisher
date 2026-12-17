# دليل ربط المنصات في لوحة تحكم AutoPublisher

يشرح هذا الدليل خطوة بخطوة كيفية قيام أي مستخدم بربط حساباته وقنواته الخمس من صفحة **المنصات وإعدادات النظام (`/settings`)** ليتم النشر التلقائي عبر **n8n** دون أي تدخل يدوي.

---

## 1. ربط قناة الواتساب (WhatsApp Channel) عبر مسح QR
تعتمد المنصة على **Evolution API** المدمج في النظام:
1. افتح صفحة **المنصات وإعدادات النظام** من القائمة الجانبية.
2. في بطاقة **واتساب (WhatsApp Channel)**، اضغط على زر **ربط القناة**.
3. سيظهر لك رمز **QR Code** على الشاشة.
4. من هاتفك: افتح **تطبيق واتساب** &larr; **الإعدادات (أو القائمة)** &larr; **الأجهزة المرتبطة (Linked Devices)** &larr; **ربط جهاز** &larr; امسح رمز الـ QR.
5. بمجرد المسح، سينتقل النظام تلقائياً إلى خطوة **اختيار القناة**:
   - ستظهر القنوات المكتشفة على حسابك لتختار منها مباشرة، **أو** يمكنك لصق رابط قناتك (مثل `https://whatsapp.com/channel/0029Va...`) أو معرّف القناة بصيغة `120363...@newsletter`.
   - تأكد أن الرقم الذي مسحت به الـ QR هو **مشرف (Admin)** في القناة ليتمكن من النشر فيها.
6. اضغط **حفظ وربط القناة**.

---

## 2. ربط قناة تليجرام (Telegram)
تحتاج إلى **توكن بوت (Bot Token)** و **معرّف القناة (Chat ID)**:
1. افتح تطبيق تليجرام وابحث عن البوت الرسمي **`@BotFather`**.
2. أرسل الأمر `/newbot` واتبع الخطوات لاختيار اسم للبوت ويوزرنيم ينتهي بـ `bot` (مثل `my_autopub_bot`).
3. سيعطيك `@BotFather` رمزاً طويلاً (**Bot Token**) مثل:
   `7123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxxxxxxx` — انسخه.
4. افتح قناتك على تليجرام &larr; **إدارة القناة (Manage Channel)** &larr; **المشرفون (Administrators)** &larr; **إضافة مشرف (Add Admin)** &larr; ابحث عن البوت الذي أنشأته وأضفه مع صلاحية **نشر الرسائل (Post Messages)**.
5. في لوحة التحكم (`/settings`) اضغط **ربط القناة** في بطاقة **تليجرام**:
   - **اسم الحساب للعرض**: اسم قناتك.
   - **Bot Token**: التوكن الذي نسخته من `@BotFather`.
   - **Chat ID**: يوزرنيم القناة مسبوقاً بـ `@` (مثل `@my_channel`) إذا كانت عامة، أو المعرّف الرقمي مثل `-1001234567890` إذا كانت خاصة.

---

## 3. ربط صفحة فيسبوك (Facebook Page)
تحتاج إلى **معرّف الصفحة (`Page ID`)** و **توكن الصفحة (`Page Access Token`)**:
1. ادخل إلى **Meta for Developers** (`https://developers.facebook.com`) وأنشئ تطبيقاً من نوع **Business**.
2. من القائمة الجانبية افتح **Tools** &larr; **Graph API Explorer**.
3. اختر تطبيقك، ثم أضف الصلاحيات التالية:
   - `pages_manage_posts`
   - `pages_read_engagement`
   - `pages_show_list`
4. اضغط **Generate Access Token** ووافق على ربط صفحتك.
5. من قائمة **User or Page** اختر **اسم صفحتك** (لتحصل على Page Access Token وليس User Token).
6. استدعِ الطلب `me?fields=id,name` في Graph API Explorer للحصول على **Page ID**، وانسخ **Access Token** من الحقل العلوي (ويُفضل تحويله إلى Long-Lived Token من أداة Access Token Debugger).
7. في لوحة التحكم (`/settings`) اضغط **ربط القناة** في بطاقة **فيسبوك** وأدخل `Page ID` و `Page Access Token`.

---

## 4. ربط حساب إنستجرام (Instagram Business)
> **ملاحظة مهمة:** يشترط Meta أن يكون حساب إنستجرام **احترافياً (Business أو Creator)** ومرتبطاً **بصفحة فيسبوك**، كما أن النشر عبر API يتطلب وجود **صورة أو فيديو** مع المنشور (لا يدعم النشر النصي بدون وسائط).

1. تأكد من تحويل حساب إنستجرام إلى **Business Account** وربطه بصفحة الفيسبوك من إعدادات الصفحة.
2. من **Graph API Explorer** في Meta for Developers أضف الصلاحيات:
   - `instagram_basic`
   - `instagram_content_publish`
   - `pages_show_list`
3. استعلم في Graph API Explorer عن:
   `{page_id}?fields=instagram_business_account`
   لتحصل على رقم **`ig_user_id`** (مثال: `17841400000000000`).
4. في لوحة التحكم (`/settings`) اضغط **ربط القناة** في بطاقة **إنستجرام** وأدخل:
   - **IG User ID**: الرقم الذي حصلت عليه.
   - **Meta Graph Access Token**: نفس التوكن الذي يحتوي صلاحيات النشر.

---

## 5. ربط قناة يوتيوب (YouTube)
> **ملاحظة مهمة:** واجهة YouTube Data API تدعم **رفع الفيديوهات (Videos / Shorts)** فقط، لذلك عند اختيار يوتيوب في الجدولة تأكد من إرفاق ملف فيديو (`MP4` / `MOV`).

1. ادخل إلى **Google Cloud Console** (`https://console.cloud.google.com`) وأنشئ مشروعاً جديداً.
2. فعّل **YouTube Data API v3** من مكتبة الـ APIs.
3. من **Credentials** أنشئ **OAuth 2.0 Client ID** (نوع Web Application) وأضف رابط الاختبار `https://developers.google.com/oauthplayground` في Authorized Redirect URIs.
4. افتح **Google OAuth Playground** (`https://developers.google.com/oauthplayground`):
   - من أيقونة الترس أعلى اليمين فعّل **Use your own OAuth credentials** وأدخل Client ID و Client Secret.
   - اختر الصلاحية `https://www.googleapis.com/auth/youtube.upload` واضغط **Authorize APIs**.
   - اضغط **Exchange authorization code for tokens** لتحصل على **`Refresh Token`** (يبدأ بـ `1//...`) بالإضافة إلى **`Access Token`**.
   - *(مهم: في Google Cloud Console تحت OAuth Consent Screen يُفضل جعل التطبيق في وضع **Publish App / Production** حتى لا تنتهي صلاحية الـ Refresh Token كل 7 أيام).*
5. في لوحة التحكم (`/settings`) اضغط **ربط القناة** في بطاقة **يوتيوب** وأدخل:
   - **Client ID** و **Client Secret**
   - **Refresh Token** (ليتجدد التوكن تلقائياً كل ساعة دون أن يفصل أبداً)
   - **Access Token** و **Channel ID** (اختياريان).

---

## ملاحظة مهمة حول الروابط والوسائط (n8n + Docker)
- إذا كنت ترفع صوراً أو فيديوهات من جهازك المحلي (`http://localhost:8000`) للنشر على **فيسبوك أو إنستجرام أو تليجرام**، فيجب أن يكون رابط الموقع في `.env` (`APP_URL`) رابطاً عاماً (HTTPS) مثل رابط Cloudflare Tunnel لكي تتمكن خوادم فيسبوك وإنستجرام وتليجرام من تنزيل الصورة/الفيديو، بينما **الواتساب (Evolution API)** يعمل محلياً داخل Docker مباشرة بدون حاجة لرابط عام.
