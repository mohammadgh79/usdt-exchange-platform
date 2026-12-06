# گایدلاین بررسی پروژه — USDT Exchange Platform

> نسخه به‌روزشده: ۲ دسامبر ۲۰۲۶  
> این سند بخش‌های ۱ تا ۵ از ساختار ۱۲‌بخشی را پوشش می‌دهد. هدف آن ثبت وضعیت قابل اتکا و جلوگیری از اشتباه گرفتن «وجود کد»، «Build موفق» و «عملکرد اثبات‌شده» است.

## دامنه و قواعد ارزیابی

- پروژه هدف ارزیابی Backend با **Node.js، TypeScript، Express.js، MongoDB/Mongoose و Redis** است.
- Frontend فعلی فقط بخش جانبی پروژه است: فایل‌های استاتیک HTML/CSS/JavaScript در `public`، همراه Chart.js و فونت Vazirmatn. **React در این پروژه استفاده نشده و نباید به‌عنوان تجربه عملی پروژه ارزیابی شود.**
- معماری تثبیت‌شده باید حفظ شود: `Route → Middleware → Controller → Service → Model/Database`.
- Business Logic باید در Service Layer باشد؛ Controller مسئول دریافت ورودی، فراخوانی Service و ساخت پاسخ HTTP است.
- تصمیم‌های معماری و قواعد مالی تثبیت‌شده بدون دلیل فنی روشن تغییر نکنند.
- کاربر تست خودکار را در برنامه این پروژه قرار نداده است؛ در ارزیابی نباید وجود تست‌های خودکار یا پوشش کامل تست ادعا شود. Build موفق نیز جایگزین تست عملکردی نیست.
- وضعیت‌ها با سه برچسب ثبت شوند: **انجام‌شده و شواهددار**، **پیاده‌سازی‌شده اما نیازمند راستی‌آزمایی**، **باقی‌مانده/نامشخص**.

---

# بخش اول: شناسنامه پروژه (Project Overview)

| عنوان | وضعیت ثبت‌شده |
|---|---|
| نام پروژه | USDT Exchange Platform |
| مخزن | `mohammadgh79/usdt-exchange-platform` |
| هدف | شبیه‌سازی Backend صرافی USDT با احراز هویت، کیف پول، خریدوفروش، واریز و برداشت، ثبت تراکنش، قیمت و امکانات مدیریتی |
| نقش‌ها | `user` و `admin`؛ مجوزهای Admin به‌صورت permission کنترل می‌شوند |
| استک اصلی | Node.js، TypeScript، Express.js، MongoDB Atlas، Mongoose، Redis/ioredis، Zod، JWT، bcryptjs، decimal.js، Helmet |
| Frontend | Static HTML/CSS/JavaScript در `public`، Chart.js و Vazirmatn؛ React استفاده نشده است |
| معماری | لایه‌ای؛ Route → Middleware → Controller → Service → Model/Database |
| وضعیت Build | در آخرین گزارش کاربر، Build پس از تغییرات امنیتی موفق بوده است؛ این گزارش جایگزین اجرای مجدد Build روی آخرین commit نیست |
| وضعیت Git ثبت‌شده | شاخه `main` در آخرین وضعیت گزارش‌شده دو commit جلوتر از `origin/main` بود؛ فایل `scripts/migrate-users-wallets.ts` تغییرکرده و `scripts/set-admin.ts` untracked بود. وضعیت فعلی باید با `git status` بررسی شود |
| محدودیت مهم | سرویس قیمت فعلی Mock است و قیمت واقعی بازار یا اتصال به بازار معاملاتی محسوب نمی‌شود |

## قابلیت‌های در دامنه پروژه

- ثبت‌نام، ورود، احراز هویت JWT و کنترل دسترسی.
- کیف پول با موجودی تومان و USDT.
- خرید و فروش USDT.
- درخواست واریز و برداشت.
- ثبت Transaction برای عملیات مالی.
- قیمت فعلی و تاریخچه قیمت.
- مدیریت حداقل/حداکثر حدود عملیات توسط Admin.
- APIهای تحلیلی Admin.
- استفاده از Redis در جریان قیمت و بخش‌هایی از جریان‌های تراکنش/پرداخت.

## قواعد تثبیت‌شده کسب‌وکار

- Admin فقط مجاز به تنظیم حداقل و حداکثر مقدار BUY، SELL، DEPOSIT و WITHDRAW است و به‌علاوه دسترسی تحلیلی تعریف‌شده دارد؛ این به معنی ساخت API عمومی برای ارتقای کاربر به Admin نیست.
- مجوزهای Admin ثبت‌شده: `transaction-limits:read`، `transaction-limits:update` و `analytics:read`.
- ایجاد/ارتقای Admin از طریق اسکریپت مستقل دیتابیس انجام می‌شود، نه endpoint عمومی.
- منطق خریدوفروش و سایر عملیات تجاری در Service قرار می‌گیرد، نه Controller.
- Collection `Order` برای BUY/SELL است؛ `Deposit` و `Withdraw` جدا هستند؛ `Transaction` سابقه انواع BUY/SELL/DEPOSIT/WITHDRAW را ثبت می‌کند.

---

# بخش دوم: شناخت استک (Tech Stack)

| فناوری | کاربرد در پروژه | ارزیابی فعلی بر اساس شواهد |
|---|---|---|
| Node.js | Runtime بک‌اند و اجرای برنامه | تجربه عملی دارد؛ استقلال در طراحی و عیب‌یابی پیچیده هنوز باید سنجیده شود |
| TypeScript | تایپ‌ها، Interfaceها، ورودی‌ها و مدل‌ها | تجربه عملی اصلاح و ساخت کد؛ Build موفق گزارش شده است |
| Express.js | Server، Routing، Middleware و Error Handling | تجربه عملی؛ تسلط مستقل کامل اثبات نشده است |
| MongoDB Atlas | ذخیره داده‌های ماندگار | اتصال Atlas قبلاً تأیید شده؛ عملیات نهایی همه جریان‌ها نیازمند راستی‌آزمایی است |
| Mongoose | Schema، Model، Validation، Reference و عملیات دیتابیس | تجربه عملی در مدل‌ها و اعتبارسنجی؛ جزئیات تمام روابط و عملیات نیازمند بررسی کد است |
| Redis / ioredis | Cache قیمت و بخش‌هایی از جریان تراکنش/پرداخت | اتصال و استفاده در پروژه گزارش شده؛ طراحی کامل consistency و failure handling باید بررسی شود |
| Zod | اعتبارسنجی ورودی API | در Validatorها استفاده شده است؛ پوشش همه endpointها باید با سورس تطبیق داده شود |
| JWT / bcryptjs | Authentication و هش رمز عبور | در جریان Auth استفاده شده؛ امنیت نهایی وابسته به تنظیمات و رفتار واقعی endpointهاست |
| decimal.js | محاسبات مالی دقیق | تصمیم و استفاده ثبت شده؛ همه محاسبات نهایی باید با Serviceها تطبیق داده شوند |
| MongoDB Decimal128 | ذخیره مقادیر مالی | در مدل‌های مالی استفاده می‌شود؛ تبدیل‌های ورودی/خروجی باید دقیق بررسی شوند |
| Helmet | هدرهای امنیتی HTTP | dependency اضافه شده؛ فعال‌بودن و تنظیمات middleware باید در نسخه نهایی سورس بررسی شود |
| Git/GitHub | نسخه‌بندی و همکاری | چند commit امنیتی ثبت شده؛ استقلال در branching/merge/rebase جداگانه ارزیابی شود |
| HTML/CSS/JavaScript | رابط استاتیک در `public` | بخشی از پروژه؛ خارج از محور ارزیابی Backend |
| Chart.js | نمودارهای رابط استاتیک | در Frontend استفاده می‌شود؛ مهارت React از آن نتیجه‌گیری نمی‌شود |
| React | استفاده نشده | غیرقابل ارزیابی از روی این پروژه؛ در رزومه به‌عنوان تجربه این پروژه ذکر نشود |

## قواعد مالی که باید در تمام بررسی‌ها ثابت بمانند

- محاسبات با `decimal.js` انجام شوند و مقادیر مالی در MongoDB با `Decimal128` ذخیره شوند.
- مقادیر تومان به عدد صحیح گرد شوند؛ روش ثبت‌شده `Decimal.ROUND_HALF_UP` است.
- مقدار USDT حداکثر ۶ رقم اعشار دارد؛ اعتبارسنجی رشته‌ای ثبت‌شده: `^\d+(\.\d{1,6})?$`.
- کارمزد خرید: ۱٫۵٪؛ کارمزد فروش: ۰٫۹۹٪؛ مالیات: ۱۰٪.
- خرید: `finalAmount = total + fee + tax`.
- فروش: `finalAmount = total - fee - tax`.
- نرخ خرید برای همان درخواست ثابت گرفته می‌شود؛ مبلغ و نرخ باید در همان عملیات سازگار بمانند.
- از تبدیل زودهنگام Decimal به JavaScript `number` در محاسبات مالی اجتناب شود.

---

# بخش سوم: بررسی ساختار پروژه (Project Structure)

## ساختار مفهومی مورد انتظار

```text
src/
├── config/          # اتصال MongoDB و Redis
├── controllers/     # لایه HTTP؛ بدون منطق تجاری سنگین
├── middlewares/     # Auth، Permission، Validation، Rate Limit، Error Handling
├── models/          # Mongoose schemas/models و type/interfaceها
├── routes/          # تعریف endpointها و زنجیره middlewareها
├── services/        # منطق تجاری و orchestration عملیات
├── validators/      # Zod schemas
├── utils/           # AppError، asyncHandler و ابزارهای مشترک
└── index.ts         # نقطه ورود برنامه

public/              # رابط استاتیک HTML/CSS/JavaScript
scripts/             # اسکریپت‌های نگهداری و مدیریت دیتابیس
```

> این ساختار یک نقشه سطح بالا است، نه فهرست قطعی همه فایل‌های آخرین commit. برای تغییرات ساختاری، ابتدا درخت واقعی مخزن بررسی شود.

## چک‌لیست بررسی ساختار

- [x] لایه‌های اصلی Route، Middleware، Controller، Service و Model در معماری پروژه تعریف شده‌اند.
- [x] نقطه ورود پروژه `src/index.ts` شناسایی شده است.
- [x] اتصال MongoDB و Redis در لایه Config قرار دارد.
- [x] پوشه `public` به Frontend استاتیک اختصاص دارد.
- [x] پوشه `scripts` برای عملیات مدیریتی/مهاجرت دیتابیس در نظر گرفته شده است.
- [x] تصمیم انتقال Business Logic از Controller به Service تثبیت شده است.
  

## الگوی جریان درخواست

1. درخواست وارد Express و Route مربوط می‌شود.
2. Middlewareهای لازم مانند rate limit، authentication، authorization/permission و validation اجرا می‌شوند.
3. Controller ورودی معتبر و هویت کاربر را دریافت می‌کند.
4. Controller متد Service مربوط را فراخوانی می‌کند.
5. Service قواعد تجاری، محاسبات مالی، عملیات Redis و عملیات دیتابیس را مدیریت می‌کند.
6. Modelها و دیتابیس داده‌ها را می‌خوانند/می‌نویسند.
7. Controller پاسخ HTTP را برمی‌گرداند؛ خطاها به Error Middleware منتقل می‌شوند.



# بخش چهارم: بررسی Backend (Node.js)

## وضعیت حوزه‌ها

| حوزه | وضعیت ثبت‌شده | نکته ارزیابی |
|---|---|---|
| Express Server و Routing | پیاده‌سازی شده | مسیرها و ترتیب middlewareها در آخرین سورس بررسی شوند |
| Authentication | پیاده‌سازی شده | JWT، هش رمز و محدودسازی درخواست‌های Auth وجود دارند؛ تنظیمات واقعی و رفتار خطا باید بررسی شوند |
| Authorization / Permissions | پیاده‌سازی شده/در حال تکمیل طبق تغییرات اخیر | `req.user` شامل role و permissions است؛ `requirePermission` مجوز را با `includes` بررسی می‌کند |
| Validation | پیاده‌سازی شده | Zod در Validatorها استفاده شده؛ پوشش همه ورودی‌ها و عدم اعتماد به داده client باید بررسی شود |
| Error Handling | پیاده‌سازی شده | AppError و Error Middleware در معماری وجود دارند؛ خطاهای async و پاسخ‌های production بررسی شوند |
| Rate Limiting | اضافه شده | نمونه تنظیم Auth: `createAuthRateLimiter("rate-limit:auth:password", 3, 600)`؛ کلیدگذاری، TTL و رفتار Redis در دسترس نبودن باید بررسی شود |
| Security Headers | Helmet dependency اضافه شده | وجود dependency به‌تنهایی فعال‌بودن middleware را اثبات نمی‌کند |
| Buy Service | پیاده‌سازی شده | idempotency، limits، موجودی، Decimal و ثبت Order/Transaction در طراحی ثبت شده‌اند؛ بررسی نهایی آخرین سورس لازم است |
| Sell Service | پیاده‌سازی شده/نیازمند مرور نهایی | حداقل/حداکثر فروش و قواعد کارمزد/مالیات ثبت شده‌اند؛ صحت همه مسیرهای موفق/ناموفق را قطعی فرض نکن |
| Deposit / Withdraw | در دامنه و مدل‌های مستقل | جریان تأیید، وضعیت‌ها، idempotency، تغییر موجودی و بازگشت وجه باید با آخرین Serviceها بررسی شود |
| Wallet | پیاده‌سازی شده | موجودی‌ها با Decimal128 هستند؛ اتمیک بودن همه تغییرات باید بررسی شود |
| Transaction | پیاده‌سازی شده | ثبت انواع عملیات و ارتباط با اسناد منبع؛ صحت cardinality و referenceها نیازمند بررسی است |
| Admin Analytics / Limits | APIها در دامنه پروژه‌اند | permissionها و محدودیت اختیارات Admin باید رعایت شوند |
| Redis Price | پیاده‌سازی شده | قیمت Mock، کلیدهای cache و TTL مشخص‌اند؛ منبع قیمت واقعی نیست |
| Build | موفق طبق آخرین گزارش کاربر | Build فقط صحت کامپایل را نشان می‌دهد، نه عملکرد کامل سیستم |
| Automated tests | در برنامه کاربر نیست | نباید وجود پوشش تست خودکار کامل ادعا شود؛ گزارش تست دستی یا Build جداگانه ثبت شود |

## مدل داده و روابط کلیدی

| موجودیت | مسئولیت |
|---|---|
| User | هویت، role و permissions |
| Wallet | موجودی تومان و USDT کاربر |
| Order | سفارش BUY/SELL |
| Deposit | درخواست واریز |
| Withdraw | درخواست برداشت |
| Transaction | سابقه مالی انواع BUY/SELL/DEPOSIT/WITHDRAW |
| TransactionLimit | حداقل و حداکثر مقادیر مجاز برای چهار عملیات |
| PriceHistory | تاریخچه قیمت ثبت‌شده |

روابط مفهومی: User مالک Wallet است و می‌تواند چند Order، Deposit، Withdraw و Transaction داشته باشد. هر عملیات مالی منبع (Order/Deposit/Withdraw) باید با Transaction متناظر سازگار باشد. جزئیات یک‌به‌یک/یک‌به‌چند، optional بودن foreign keyها و نحوه جلوگیری از orphan record باید مستقیماً با Schemaهای آخرین نسخه تطبیق داده شود.

## Idempotency و Indexها

- Index ترکیبی ثبت‌شده: `userId_1_idempotencyKey_1` با unique و partial filter برای کلیدهای رشته‌ای.
- Index یکتا برای `transactionId_1` نیز ثبت شده است.
- کلید idempotency خرید trim می‌شود و حداکثر طول ثبت‌شده ۱۲۸ کاراکتر است.
- تکرار همان کلید با نوع عملیات یا مقدار متفاوت نباید به‌عنوان همان درخواست قبلی پذیرفته شود.
- قبل از اعلام ایمنی idempotency، باید unique index واقعی در دیتابیس، رفتار Duplicate Key، race condition و پاسخ درخواست تکراری بررسی شوند.

## Redis و قیمت

- کلیدهای قیمت: `price:usdt-toman` و `price:usdt-toman:last`.
- TTL قیمت: ۱۰ ثانیه.
- قیمت پایه ثبت‌شده: ۶۰٬۰۰۰ تومان.
- حداکثر نوسان ثبت‌شده: ۰٫۵٪؛ mean reversion برابر ۰٫۰۲؛ حداکثر history برابر ۱۰۰.
- این اعداد مربوط به سازوکار Mock پروژه‌اند و قیمت بازار نیستند.

## امنیت و Admin

- مجوزهای مورد انتظار Admin: `transaction-limits:read`، `transaction-limits:update` و `analytics:read`.
- `auth.middlewares.ts` شامل `req.user` با `id`، `role` و `permissions` و middleware بررسی permission گزارش شده است.
- JWT در `auth.controller.ts` permissions را نیز در payload قرار می‌دهد؛ پیش‌فرض ثبت‌شده آرایه خالی است.
- `scripts/migrate-users-wallets.ts` برای انتقال آرایه permissions در migration اصلاح شده است.
- `scripts/set-admin.ts` به‌عنوان اسکریپت مستقل تنظیم Admin اضافه شده؛ متغیرهای تأیید ثبت‌شده `ADMIN_EMAIL` و `CONFIRM_ADMIN_SETUP=YES` هستند.
- آخرین وضعیت Git ثبت‌شده برای `scripts/set-admin.ts`، untracked بود؛ بنابراین commit شدن آن را فرض نکن.
- هرگز برای راحتی کار یک endpoint عمومی ارتقای نقش Admin اضافه نکن.

## تجربه عملی ثبت‌شده

- کاربر Build پروژه را پس از تغییرات امنیتی موفق گزارش کرده است.
- تغییرات امنیتی در commit `dbd2dad` با پیام `security: harden API validation and request handling` ثبت شده‌اند.
- اضافه‌شدن Helmet در commit `14008b8` با پیام `chore: add helmet dependency` ثبت شده است.
- این اطلاعات تاریخی‌اند؛ قبل از تصمیم جدید، `git status -sb` و آخرین diff ملاک‌اند.

---

# بخش پنجم: بررسی Frontend (React)

> عنوان اصلی این بخش حفظ شده، اما پروژه فعلی React ندارد. رابط کاربری در `public` به‌صورت HTML/CSS/JavaScript استاتیک پیاده شده و از Chart.js و Vazirmatn استفاده می‌کند. بنابراین این پروژه مدرک تجربه React نیست.

| موضوع | وضعیت واقعی پروژه | روش ارزیابی |
|---|---|---|
| React Components | استفاده نشده | از این پروژه قابل ارزیابی نیست |
| Props و State | استفاده نشده | از این پروژه قابل ارزیابی نیست |
| React Hooks | استفاده نشده | از این پروژه قابل ارزیابی نیست |
| React Router | استفاده نشده/شواهدی ثبت نشده | از این پروژه قابل ارزیابی نیست |
| HTML/CSS/JavaScript | وجود دارد | فقط در صورت نیاز و جدا از ارزیابی Backend بررسی شود |
| API Integration | رابط استاتیک با Backend در ارتباط است | تمام درخواست‌ها و مدیریت خطاها در این سند تأیید نشده‌اند |
| Chart.js | استفاده شده | ابزار نمودار است و نباید با React اشتباه گرفته شود |
| Loading/Error States | شواهد کافی ثبت نشده | نیازمند مرور فایل‌های `public` |



