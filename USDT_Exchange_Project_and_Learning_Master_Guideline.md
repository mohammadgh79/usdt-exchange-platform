# USDT Exchange Platform — Project & Personal Learning Master Guideline

**نسخه یکپارچه | تاریخ به‌روزرسانی: ۶ دسامبر ۲۰۲۶**

این سند مرجع واحد پروژه صرافی USDT است و دو بخش را در یک ساختار نگه می‌دارد:  
۱) مشخصات فنی، معماری، مدل داده، قواعد کسب‌وکار و پیاده‌سازی‌های پروژه  
۲) سوابق یادگیری، فعالیت‌های عملی، گزارش‌های هفتگی و ارزیابی مهارت‌های Backend

---

# بخش A — Project Review

## 1. شناسنامه پروژه

| عنوان | شرح |
|---|---|
| نام پروژه | USDT Exchange Platform |
| مخزن | `mohammadgh79/usdt-exchange-platform` |
| هدف | پیاده‌سازی یک Backend برای شبیه‌سازی عملیات صرافی USDT شامل احراز هویت، کیف پول، خریدوفروش، واریز، برداشت، ثبت تراکنش، قیمت و امکانات مدیریتی |
| نقش‌های کاربری | `user` و `admin` |
| تمرکز فنی | Node.js، TypeScript، Express.js، MongoDB/Mongoose و Redis |
| ابزارهای مکمل | Zod، JWT، bcryptjs، decimal.js، Helmet، ioredis |
| رابط کاربری | فایل‌های استاتیک HTML/CSS/JavaScript در `public`، همراه Chart.js و فونت Vazirmatn |
| قیمت | سرویس قیمت فعلی از منطق Mock استفاده می‌کند و منبع قیمت واقعی بازار نیست |
| معماری | Layered Architecture با جداسازی Route، Middleware، Controller، Service و Model/Database |

## 2. فناوری‌ها و نقش آن‌ها

| فناوری | نقش در پروژه |
|---|---|
| Node.js | Runtime اجرای Backend |
| TypeScript | تایپ‌گذاری و ساختاردهی کد Backend |
| Express.js | ساخت HTTP Server، Routeها و Middlewareها |
| MongoDB Atlas | پایگاه داده اصلی |
| Mongoose | تعریف Schema/Model، ارتباط داده‌ها و عملیات دیتابیس |
| Redis / ioredis | نگهداری Cache قیمت و استفاده در جریان‌های مرتبط با تراکنش/پرداخت |
| Zod | اعتبارسنجی داده‌های ورودی |
| JWT | احراز هویت و انتقال اطلاعات هویتی/مجوزها |
| bcryptjs | Hash و مقایسه رمز عبور |
| decimal.js | محاسبات مالی دقیق |
| MongoDB Decimal128 | ذخیره دقیق مقادیر مالی |
| Helmet | افزودن لایه Security Headers به Express |
| Chart.js | نمودارهای رابط استاتیک |

> React در این پروژه استفاده نشده است و در ارزیابی تجربه عملی این پروژه، فناوری محسوب نمی‌شود.

## 3. معماری و جریان درخواست

ساختار معماری مورد استفاده:

`Route → Middleware → Controller → Service → Model/Database`

مسئولیت لایه‌ها:

1. **Route:** تعریف مسیر HTTP و اتصال Middlewareها و Controller.
2. **Middleware:** مدیریت دغدغه‌های مشترک مانند Authentication، Authorization، Validation، Rate Limiting و Error Handling.
3. **Controller:** دریافت داده معتبر و هویت کاربر، فراخوانی Service و ساخت پاسخ HTTP.
4. **Service:** اجرای Business Logic، محاسبات مالی، بررسی محدودیت‌ها، کنترل موجودی، Idempotency و هماهنگی عملیات Redis/Database.
5. **Model/Database:** تعریف ساختار داده و انجام عملیات پایگاه داده.

اصل معماری تثبیت‌شده: منطق کسب‌وکار در Service Layer قرار می‌گیرد و Controller نازک باقی می‌ماند. تصمیم‌های تثبیت‌شده پروژه بدون دلیل فنی روشن تغییر نمی‌کنند.

## 4. دامنه قابلیت‌ها

- ثبت‌نام، ورود و احراز هویت.
- کنترل دسترسی بر اساس Role و Permission.
- کیف پول با موجودی تومان و USDT.
- خرید و فروش USDT.
- درخواست واریز و برداشت تومان.
- ثبت سوابق مالی در Transaction.
- قیمت فعلی و تاریخچه قیمت.
- محدودیت حداقل و حداکثر برای عملیات مالی.
- APIهای تحلیلی مدیریتی.

## 5. Endpointها و سطح کاربرد

مسیرهای زیر در سوابق پروژه ثبت و در ساختار Backend مورد استفاده قرار گرفته‌اند:

| Method | Endpoint | کاربرد |
|---|---|---|
| POST | `/auth/register` | ثبت‌نام کاربر |
| POST | `/auth/login` | ورود کاربر |
| GET | `/auth/me` | دریافت اطلاعات کاربر احراز هویت‌شده |
| GET | `/price` | دریافت قیمت فعلی USDT |
| GET | `/price/history` | دریافت تاریخچه قیمت |
| GET | `/wallet` | دریافت کیف پول کاربر |
| GET | `/transactions` | دریافت تراکنش‌ها با قابلیت صفحه‌بندی |
| GET | `/transactions/daily-summary` | خلاصه روزانه تراکنش‌ها |
| POST | `/buy` | ثبت عملیات خرید USDT |
| POST | `/sell` | ثبت عملیات فروش USDT |

Endpointهای مدیریتی در حوزه تنظیم محدودیت‌های معاملاتی و دریافت آمار مدیریتی قرار می‌گیرند. مسیرهای واریز و برداشت نیز در دامنه عملیاتی پروژه و مدل‌های مستقل Deposit و Withdraw تعریف شده‌اند.

## 6. مدل داده و ارتباط موجودیت‌ها

| Model / Collection | مسئولیت |
|---|---|
| User | اطلاعات هویتی، رمز Hash‌شده، Role و Permissions |
| Wallet | موجودی تومان و USDT و ارتباط با کاربر |
| Order | اطلاعات سفارش‌های BUY و SELL |
| Deposit | درخواست‌های واریز |
| Withdraw | درخواست‌های برداشت |
| Transaction | سابقه مالی عملیات BUY/SELL/DEPOSIT/WITHDRAW |
| TransactionLimit | محدودیت‌های حداقل و حداکثر عملیات |
| PriceHistory | تاریخچه قیمت ثبت‌شده |

روابط مفهومی:

- هر User مالک Wallet خود است.
- هر User می‌تواند چند Order، Deposit، Withdraw و Transaction داشته باشد.
- Order برای BUY/SELL استفاده می‌شود.
- Deposit و Withdraw اسناد مستقل خود را دارند.
- Transaction سابقه مالی انواع عملیات را ثبت می‌کند و به سند مرتبط با نوع عملیات Reference دارد.

## 7. قواعد مالی تثبیت‌شده

### دقت و ذخیره‌سازی

- محاسبات مالی با `decimal.js` انجام می‌شوند.
- مقادیر مالی در MongoDB با `Decimal128` ذخیره می‌شوند.
- مبلغ تومان عدد صحیح است.
- گردکردن تومان با `Decimal.ROUND_HALF_UP` انجام می‌شود.
- مقدار USDT حداکثر ۶ رقم اعشار دارد.
- ورودی مقدار USDT با رشته و الگوی حداکثر ۶ رقم اعشار اعتبارسنجی می‌شود.

### خرید (BUY)

- کارمزد: ۱٫۵٪ از `total`
- مالیات: ۱۰٪ از `total`
- `total = amount × price`
- `finalAmount = total + fee + tax`
- قیمت برای هر درخواست خرید در زمان محاسبه همان درخواست ثابت در نظر گرفته می‌شود.

### فروش (SELL)

- کارمزد: ۰٫۹۹٪ از `total`
- مالیات: ۱۰٪ از `total`
- `total = amount × price`
- `finalAmount = total - fee - tax`

### کیف پول

- فیلد موجودی تومان: `amountToman`
- فیلد موجودی USDT: `amountUSDT`
- هر دو مقدار از نوع Decimal128 هستند.

## 8. Idempotency و سازگاری تراکنش

- کلید Idempotency برای جلوگیری از اجرای تکراری درخواست مالی استفاده می‌شود.
- کلید خرید trim می‌شود و حداکثر طول ثبت‌شده آن ۱۲۸ کاراکتر است.
- Index ترکیبی ثبت‌شده: `userId_1_idempotencyKey_1` با unique و partial filter برای کلیدهای رشته‌ای.
- Index یکتای `transactionId_1` نیز در مدل‌های مرتبط ثبت شده است.
- استفاده مجدد از یک کلید با نوع عملیات یا مقدار متفاوت، درخواست معادل قبلی محسوب نمی‌شود.
- عملیات مالی باید ارتباط Wallet، سند عملیات و Transaction را در یک جریان سازگار حفظ کند.

## 9. Redis و سرویس قیمت

کلیدهای قیمت:

- `price:usdt-toman`
- `price:usdt-toman:last`

پارامترهای سرویس قیمت Mock:

| پارامتر | مقدار |
|---|---:|
| قیمت پایه | ۶۰٬۰۰۰ تومان |
| TTL قیمت | ۱۰ ثانیه |
| حداکثر نوسان | ۰٫۵٪ |
| Mean Reversion | ۰٫۰۲ |
| حداکثر تاریخچه | ۱۰۰ رکورد |

نقش Redis در این پروژه شامل Cache قیمت و استفاده در بخش‌هایی از جریان‌های تراکنش/پرداخت است. Redis در کنار MongoDB کار می‌کند: Redis برای داده‌های سریع و موقت/Cache و MongoDB برای داده‌های پایدار دامنه استفاده می‌شود.

## 10. احراز هویت، مجوزها و امنیت

- احراز هویت با JWT انجام می‌شود.
- رمز عبور با bcryptjs Hash و مقایسه می‌شود.
- اطلاعات `req.user` شامل `id`، `role` و `permissions` است.
- Middleware مجوز، Permission لازم را با آرایه مجوزهای کاربر تطبیق می‌دهد.
- اعتبارسنجی ورودی با Zod و Middleware اعتبارسنجی انجام می‌شود.
- محدودسازی درخواست‌های احراز هویت با Auth Rate Limiter انجام شده است.
- نمونه تنظیم ثبت‌شده: `createAuthRateLimiter("rate-limit:auth:password", 3, 600)`.
- Helmet به وابستگی‌های پروژه اضافه شده است.

### سیاست Admin

ادمین فقط این مجوزها را دریافت می‌کند:

- `transaction-limits:read`
- `transaction-limits:update`
- `analytics:read`

اختیار Admin در این پروژه به تنظیم حداقل/حداکثر BUY، SELL، DEPOSIT و WITHDRAW و مشاهده آمار مدیریتی محدود است. ایجاد یا ارتقای Admin از طریق endpoint عمومی انجام نمی‌شود؛ اسکریپت مستقل دیتابیس برای این کار در نظر گرفته شده است.

اسکریپت تنظیم Admin از متغیرهای `ADMIN_EMAIL` و `CONFIRM_ADMIN_SETUP=YES` استفاده می‌کند. Migration کاربران نیز برای انتقال آرایه `permissions` به‌روزرسانی شده است.

## 11. Build، Git و نقاط عطف ثبت‌شده

- اجرای Build پس از مجموعه تغییرات امنیتی در گزارش کاربر موفق ثبت شده است.
- Commit `dbd2dad`: `security: harden API validation and request handling`
- Commit `14008b8`: `chore: add helmet dependency`
- تغییرات امنیتی شامل Validatorهای Auth و Transaction Query، Auth Rate Limiter، اصلاح Error Handling، کنترل دسترسی و تغییرات مرتبط با درخواست‌ها بوده‌اند.
- در سوابق Git ثبت‌شده، شاخه `main` دو commit جلوتر از `origin/main` بوده است.
- فایل Migration و اسکریپت مستقل Admin نیز در همان مرحله کاری به‌روزرسانی/ایجاد شده‌اند.

## 12. جمع‌بندی فنی

این پروژه یک Backend چندلایه با Node.js، TypeScript و Express.js است که MongoDB/Mongoose را برای داده‌های پایدار و Redis را برای Cache و جریان‌های سریع به‌کار می‌گیرد. دامنه اصلی آن عملیات مالی BUY/SELL/DEPOSIT/WITHDRAW، کیف پول، ثبت Transaction، احراز هویت، مجوزهای مدیریتی و محدودیت‌های مالی است. تصمیم‌های معماری، قواعد مالی و سیاست‌های امنیتی فوق، مبنای ثابت نگهداری و توسعه پروژه هستند.


## پیوست فنی — نقشه ساختار Backend

```text
src/
├── config/
│   ├── db.ts
│   └── redis.ts
├── controllers/
│   ├── auth.controller.ts
│   ├── admin.controller.ts
│   ├── wallet.controller.ts
│   └── کنترلرهای عملیات مالی
├── middlewares/
│   ├── auth.middlewares.ts
│   ├── auth-rate-limit.middleware.ts
│   ├── error.middleware.ts
│   └── middlewareهای validation و permission
├── models/
│   ├── user
│   ├── wallet
│   ├── order
│   ├── transaction
│   ├── deposit
│   ├── withdraw
│   ├── transaction-limit
│   └── price-history
├── routes/
│   ├── auth.routes.ts
│   ├── مسیرهای عملیات مالی
│   └── مسیرهای مدیریتی
├── services/
│   ├── price.service.ts
│   ├── buy.service.ts
│   ├── sell.service.ts
│   └── سرویس‌های دامنه و مدیریت
├── validators/
│   ├── auth.validator.ts
│   └── transaction-query.validator.ts
├── utils/
│   ├── AppError.ts
│   └── asyncHandler.ts
└── index.ts

public/   # رابط استاتیک HTML/CSS/JavaScript
scripts/  # migration و تنظیم Admin
```

## وابستگی‌های اصلی ثبت‌شده

| وابستگی | کاربرد |
|---|---|
| `express` | HTTP Server و Routing |
| `mongoose` | ارتباط MongoDB و مدل‌سازی |
| `ioredis` | اتصال و عملیات Redis |
| `zod` | Schema Validation |
| `decimal.js` | محاسبات مالی دقیق |
| `bcryptjs` | Hash رمز عبور |
| `helmet` | Security Headers |
| `jsonwebtoken` | JWT Authentication |
| `typescript` | Type System و کامپایل |
| `tsx` | اجرای TypeScript در محیط توسعه |

نسخه‌های ثبت‌شده در یکی از وضعیت‌های package پروژه: Express `5.2.1`، Mongoose `9.9.5`، ioredis `6.0.0`، Zod `4.6.4` و TypeScript `7.0.2`.

## مسیر مفهومی یک درخواست مالی

1. درخواست HTTP وارد Route می‌شود.
2. Rate Limiter، Authentication، Authorization و Validation متناسب با Endpoint اجرا می‌شوند.
3. Controller داده‌های معتبر و شناسه کاربر را به Service می‌دهد.
4. Service محدودیت‌های معامله، موجودی، قیمت، کارمزد، مالیات و Idempotency را مدیریت می‌کند.
5. عملیات لازم روی Redis و MongoDB اجرا می‌شود.
6. اسناد مالی مرتبط و Transaction در ساختار دامنه ثبت می‌شوند.
7. نتیجه به Controller بازمی‌گردد و پاسخ HTTP ساخته می‌شود.
8. خطاها از مسیر Error Handling مرکزی مدیریت می‌شوند.


---

# بخش B — Personal Learning & Skill Assessment

## 13. روش ثبت یادگیری

یادگیری پروژه فقط به مطالعه تئوری محدود نبوده است. موارد زیر همگی در سابقه یادگیری قرار می‌گیرند:

- توضیح و تحلیل مفاهیم فنی.
- پیاده‌سازی کد با راهنمایی مرحله‌ای.
- اصلاح کد موجود و تحلیل خطا.
- تصمیم‌گیری معماری در گفت‌وگو و تبدیل آن به تغییر کد.
- اجرای دستورها، Build، بررسی لاگ و عیب‌یابی محیط.
- مرور کدهای نوشته‌شده توسط دستیار و فهم نقش هر تابع/لایه.

در ارزیابی مهارت، «یادگیری با راهنمایی» و «استقلال در اجرا» دو شاخص جدا هستند؛ هر دو تجربه و پیشرفت واقعی محسوب می‌شوند.

## 14. Learning Log — دفترچه یادگیری

### ۷ تا ۱۳ نوامبر ۲۰۲۶ — مبانی ساختار پروژه و مدل‌های Mongoose

**موضوعات یادگرفته‌شده**
- Interface در TypeScript و تفاوت آن با Mongoose Schema.
- تفاوت `Types.ObjectId` و `Schema.Types.ObjectId`.
- کاربرد `ref`، `unique` و `timestamps`.
- تفاوت محدودیت `min` برای مقادیر عددی و شناسه‌ها.
- Middleware، `next` و Error-handling Middleware.
- `AppError`، ارث‌بری از `Error` و `statusCode`.
- `asyncHandler` و انتقال خطای Promise با `catch(next)`.
- اعتبارسنجی ورودی با Zod و `safeParse`.
- Mongoose `pre("validate")`، مفهوم `this` و `this.invalidate()`.

**کارهای عملی**
- اصلاح Interface سفارش و هماهنگ‌کردن آن با Model.
- افزودن timestamps به Order و هماهنگی Interface تاریخچه قیمت.
- ساخت Interface و Modelهای Deposit و Withdraw.
- افزودن وضعیت `REJECTED` به TransactionStatus.
- افزودن unique برای `transactionId` در مدل‌های مرتبط.
- بررسی ارتباط نوع Transaction با Referenceهای مدل‌های منبع.
- استفاده از ترمینال برای یافتن فایل‌ها، بررسی اندازه فایل‌ها و شناسایی فایل‌های خالی.

### ۹ نوامبر ۲۰۲۶ — راه‌اندازی و اتصال سرویس‌ها

- اجرای پروژه و کار با npm scripts.
- بررسی اتصال MongoDB و Redis.
- آشنایی عملی با ساختار Config و اتصال سرویس‌ها.
- مشاهده و بررسی مسیرهای Price، Wallet و Transactions.
- کار با لاگ‌های اجرای Backend و تشخیص مسیر درخواست‌ها.

### ۱۰ نوامبر ۲۰۲۶ — مدل‌های مالی و اتصال عملیات به دیتابیس

- بررسی ارتباط Order و Transaction.
- اتصال بخش‌هایی از جریان BUY/SELL به MongoDB.
- آشنایی با خطاهای TypeScript در عملیات دیتابیس.
- اجرای Build و اصلاح خطاهای نوع و ساختار داده.

### ۱۵ نوامبر ۲۰۲۶ — MongoDB Session و Transaction

- آشنایی با `startSession()`، `withTransaction()` و `endSession()`.
- بررسی مفهوم Session در عملیات چندسندی.
- بررسی نقش `finally` برای آزادسازی Session.
- دنبال‌کردن انتقال Session بین Service و عملیات دیتابیس.
- فهم ارتباط Transaction دیتابیس با سازگاری Wallet و اسناد مالی.

### ۱۶ نوامبر ۲۰۲۶ — محیط توسعه Windows و TypeScript

- نصب وابستگی‌ها و اجرای npm در PowerShell با `npm.cmd`.
- اجرای `tsc --noEmit` و Build.
- بررسی متغیرهای محیطی `MONGODB_URI` و `REDIS_URL`.
- تشخیص تفاوت خطای تنظیم محیط با خطای کد.

### ۱۷ نوامبر ۲۰۲۶ — جداسازی Business Logic و Idempotency

- بررسی مسئولیت Controller و Service.
- تشخیص محل قرارگیری منطق کسب‌وکار.
- تثبیت اصل انتقال Business Logic به Service Layer.
- آشنایی با Header به نام `Idempotency-Key`.
- بررسی کاربرد Idempotency در جلوگیری از اجرای دوباره عملیات مالی.

### ۲۲ نوامبر ۲۰۲۶ — Sell Service و دقت مالی

- مرور Sell Service و قواعد محاسبه مبلغ.
- استفاده از decimal.js به‌جای محاسبات شناور معمولی.
- بررسی دقت ۶ رقم اعشار USDT.
- بررسی Session/Transaction، وضعیت REJECTED و Idempotency.
- مرور ارتباط موجودی کیف پول با ثبت سفارش و تراکنش.

### ۲۴ نوامبر ۲۰۲۶ — Price، Wallet و Transaction API

- اجرای پروژه و مشاهده لاگ مسیرهای Price، Wallet و Transactions.
- آشنایی با مسیر درخواست تا Controller و Service.
- بررسی تاریخچه قیمت و ارتباط آن با Cache.
- طرح و تحلیل موضوع جلوگیری از ثبت تکراری PriceHistory در مسیر خواندن Cache.

### ۲۷ نوامبر ۲۰۲۶ — Git، محیط پروژه و اجرای Backend

- کار عملی با Git clone و pull.
- تشخیص مسیر صحیح پروژه و محل `package.json`.
- نصب وابستگی‌ها و اجرای پروژه.
- تنظیم متغیرهای محیطی و بررسی اتصال سرویس‌ها.
- آماده‌سازی درخواست‌های دستی برای بررسی SELL API و کار با Bearer Token.

### ۲۹ نوامبر ۲۰۲۶ — Authentication Rate Limiting و Email Normalization

- تحلیل فایل `auth-rate-limit.middleware.ts`.
- بررسی فراخوانی `createAuthRateLimiter("rate-limit:auth:password", 3, 600)`.
- شناخت هدف Rate Limiting در جلوگیری از تلاش‌های پرتکرار احراز هویت.
- تحلیل نرمال‌سازی ایمیل: تبدیل به رشته، trim، lowercase و محدودیت طول ۲۵۴ کاراکتر.
- ارتباط Middleware، کلید Redis و محدودیت تعداد درخواست‌ها.

### ۳۰ نوامبر ۲۰۲۶ — Security Hardening و Admin Permissions

- کار با Zod Validatorهای Auth و Transaction Query.
- بررسی اعتبارسنجی ورودی و مدیریت خطا.
- افزودن Auth Rate Limiter.
- افزودن Helmet به وابستگی‌های پروژه.
- بررسی JWT، Role و Permission.
- تعریف مجوزهای Admin و اصل عدم ایجاد API عمومی برای ارتقای نقش.
- به‌روزرسانی Migration برای انتقال Permissions.
- ایجاد اسکریپت مستقل تنظیم Admin.
- اجرای Build موفق پس از تغییرات امنیتی.

### ۲ دسامبر ۲۰۲۶ — یکپارچه‌سازی مستندات و ارزیابی یادگیری

- مرور ساختار گایدلاین فنی و گایدلاین ارزیابی مهارت.
- یکپارچه‌سازی تصمیم‌های معماری، وضعیت فنی و سوابق یادگیری.
- تفکیک یادگیری مفهومی، پیاده‌سازی با راهنمایی و اجرای مستقل.
- تنظیم قالب ثابت برای ثبت جلسات و گزارش‌های هفتگی.

### ۶ دسامبر ۲۰۲۶ — Redis و Rate Limiting

- تمرکز آموزشی روی نقش Redis در پروژه.
- بررسی ارتباط Rate Limiting با Redis و کلیدهای محدودسازی درخواست.
- مرور نمونه تنظیم Auth Rate Limiter و پارامترهای آن.
- قرار دادن رفتار Redis در کنار Middlewareهای Express و جریان درخواست‌های احراز هویت به‌عنوان موضوع تحلیل فنی.

## 15. Weekly Reports — گزارش‌های هفتگی

### هفته اول | ۷ تا ۱۳ نوامبر ۲۰۲۶

**تمرکز:** ساختار پروژه، مدل‌سازی داده و مبانی Express/Mongoose.

**موضوعات یادگیری**
- Middleware و Error Handling.
- Zod و safeParse.
- Interface، Schema، Model، ObjectId، Reference و timestamps.
- Mongoose Hook و ارتباط Transaction با اسناد منبع.

**فعالیت‌های عملی**
- اصلاح Interface و Modelهای Order و PriceHistory.
- ایجاد مدل‌های Deposit و Withdraw.
- افزودن وضعیت REJECTED و Unique Constraint.
- بررسی خطاهای TypeScript و اجرای Build.
- کار با ترمینال برای بررسی ساختار فایل‌ها.

**خروجی یادگیری:** شناخت بهتر ارتباط لایه‌های Backend و مدل‌های داده و توانایی انجام اصلاحات مشخص در کد با راهنمایی.

### هفته دوم | ۱۴ تا ۲۰ نوامبر ۲۰۲۶

**تمرکز:** منطق تجاری و جداسازی لایه‌ها.

**موضوعات یادگیری**
- MongoDB Session و Transaction.
- چرخه `startSession`، `withTransaction` و `endSession`.
- مسئولیت Controller در برابر Service.
- Idempotency و Header مربوط به آن.

**فعالیت‌های عملی**
- مرور مسیر BUY و مدیریت Session.
- تحلیل ساختار Controller و انتقال منطق تجاری به Service.
- تثبیت تصمیم معماری Service Layer.
- کار با npm و TypeScript در محیط Windows.

**خروجی یادگیری:** درک روشن‌تر از مرز لایه‌ها و اهمیت اجرای سازگار عملیات چندسندی در عملیات مالی.

### هفته سوم | ۲۱ تا ۲۷ نوامبر ۲۰۲۶

**تمرکز:** منطق SELL، دقت مالی، اجرای پروژه و Git.

**موضوعات یادگیری**
- Decimal.js و Decimal128.
- دقت ۶ رقم اعشار USDT و گردکردن تومان.
- Idempotency و وضعیت‌های تراکنش.
- اجرای پروژه و بررسی APIها.
- Git clone/pull، ساختار پروژه و تنظیم محیط.

**فعالیت‌های عملی**
- مرور Sell Service و قواعد کارمزد/مالیات.
- مشاهده لاگ Price، Wallet و Transaction.
- بررسی Cache و تاریخچه قیمت.
- اجرای پروژه در محیط محلی و آماده‌سازی درخواست‌های API.

**خروجی یادگیری:** آشنایی عملی بیشتر با منطق مالی و روند اجرای Backend و عیب‌یابی محیط.

### هفته چهارم | ۲۸ نوامبر تا ۴ دسامبر ۲۰۲۶

**تمرکز:** امنیت، اعتبارسنجی و کنترل دسترسی.

**موضوعات یادگیری**
- Rate Limiting و Auth Middleware.
- Email Normalization.
- Zod Validation.
- JWT، Role و Permission.
- Helmet و Security Headers.
- Migration و مدیریت Admin از طریق اسکریپت مستقل.

**فعالیت‌های عملی**
- بررسی Auth Rate Limiter و کلید Redis.
- به‌روزرسانی Validatorها و مدیریت درخواست‌ها.
- تعریف Permissionهای Admin.
- اصلاح Migration و ایجاد اسکریپت Admin.
- ثبت Commitهای امنیتی و اجرای Build موفق.

**خروجی یادگیری:** مواجهه عملی با لایه‌های امنیتی Backend و کنترل دسترسی مبتنی بر Permission.

### جلسه تکمیلی | ۶ دسامبر ۲۰۲۶

**تمرکز:** تعمیق مفاهیم Redis و Rate Limiting.

**موضوعات یادگیری**
- نقش Redis در معماری پروژه.
- کاربرد کلیدهای Redis در محدودسازی درخواست.
- ارتباط Middlewareهای Express با سرویس Redis.
- تحلیل تنظیم Auth Rate Limiter.

## 16. ارزیابی مهارت‌های Backend

مقیاس:

| سطح | تعریف |
|---:|---|
| ۰ | آشنایی ندارد |
| ۱ | شناخت مفهومی اولیه |
| ۲ | توانایی استفاده و اصلاح با راهنمایی |
| ۳ | اجرای مستقل یک تسک متعارف |
| ۴ | طراحی مستقل، تحلیل Trade-off و بهینه‌سازی |

ارزیابی فعلی بر مبنای فعالیت‌های ثبت‌شده در همین پروژه:

| مهارت | سطح ثبت‌شده | شواهد فعالیت |
|---|---:|---|
| JavaScript | ۲ | کار با منطق درخواست‌ها، شرط‌ها و مفاهیم پایه زبان |
| TypeScript | ۲ | اصلاح Interface/Type و بررسی خطاهای کامپایل |
| Node.js | ۲ | نصب وابستگی‌ها، npm scripts، اجرای Backend و تنظیم محیط |
| Express.js | ۲ | Route، Middleware، Request/Response، Error Handling و Auth Middleware |
| Async/Await و Promise | ۲ | بررسی async flow، `asyncHandler` و انتقال خطا |
| REST API | ۲ | کار با endpointهای Auth، Price، Wallet، Transactions، BUY و SELL |
| MongoDB | ۲ | مدل‌سازی داده، Session/Transaction، Index و ارتباط اسناد |
| Mongoose | ۲ | Interface، Schema، Model، Reference، Hook و Validation |
| Redis | ۲ | Cache قیمت، کلیدهای Redis و استفاده در Rate Limiting |
| Zod | ۲ | تعریف Schema و اعتبارسنجی ورودی |
| Authentication | ۲ | JWT، bcryptjs و Middleware احراز هویت |
| Authorization | ۲ | Role، Permission و `requirePermission` |
| Security | ۲ | Rate Limiting، Validation، Helmet و سیاست Admin |
| Debugging | ۲ | بررسی خطاهای TypeScript، نام فایل، متغیر محیطی و اجرای پروژه |
| Git/GitHub | ۲ | clone، pull، commit و کار با وضعیت Branch |
| Problem Solving | ۲ | تقسیم مسئله، بررسی خطا و اصلاح مرحله‌ای با راهنمایی |

این سطح‌ها بازتاب تجربه عملی و یادگیری انجام‌شده در پروژه هستند و بین کار با راهنمایی و استقلال کامل تمایز قائل می‌شوند.

## 17. استقلال در انجام کارها

| نوع فعالیت | تجربه ثبت‌شده |
|---|---|
| خواندن کد موجود | بررسی Middleware، Validator، Model، Service و جریان درخواست |
| توضیح منطق کد | تحلیل مفاهیم Error Handling، Idempotency، Session، Rate Limiting و Permission |
| اصلاح کد موجود | اصلاح Interface/Model، Validator و ساختارهای مرتبط |
| پیاده‌سازی با راهنمایی | مدل‌های مالی، بخش‌هایی از Service و تغییرات امنیتی |
| عیب‌یابی | خطاهای TypeScript، تنظیمات محیط، مسیر فایل و اجرای پروژه |
| تصمیم معماری | تثبیت Service Layer، سیاست Admin و قواعد مالی |
| کار با Git | clone، pull، commit و بررسی وضعیت Branch |

## 18. دستاوردهای قابل ارائه در رزومه و مصاحبه

- توسعه و بازبینی Backend یک پلتفرم تمرینی صرافی USDT با Node.js، TypeScript و Express.js.
- مدل‌سازی داده‌های User، Wallet، Order، Deposit، Withdraw و Transaction با MongoDB/Mongoose.
- استفاده از Redis برای Cache قیمت و جریان‌های مرتبط با تراکنش و Rate Limiting.
- استفاده از decimal.js و MongoDB Decimal128 برای مدیریت دقت محاسبات مالی.
- کار با JWT Authentication، bcryptjs، Role-Based و Permission-Based Authorization.
- استفاده از Zod برای اعتبارسنجی ورودی‌ها.
- کار با Auth Rate Limiting و Helmet.
- طراحی سیاست دسترسی Admin و مدیریت Admin از طریق اسکریپت مستقل.
- کار با MongoDB Session/Transaction و مفهوم Idempotency در عملیات مالی.
- جداسازی Business Logic از Controller و قراردادن آن در Service Layer.



**اصل نگهداری سند:** این فایل مرجع واحد پروژه و یادگیری است. هر تغییر معماری، قاعده مالی، قابلیت فنی، فعالیت یادگیری یا گزارش هفتگی جدید باید در همین سند و در بخش مرتبط ثبت شود. تصمیم‌های تثبیت‌شده قبلی بدون دلیل فنی روشن تغییر داده نمی‌شوند.
