# بستهٔ آپلود دستی — یونان‌نشین (`greece-iran.ir`)

این پوشه همان محتوای `greece-upload-manual.zip` است، بازشده و آمادهٔ کپی روی سرور.

- **۳۴ فایل، ۲۷۱٬۱۰۳ بایت.**
- همهٔ مسیرها **نسبت به ریشهٔ `public/`** سرویس `nodejs-oym5tv` هستند: `greece-iran.ir/public/` در File Manager چابکان.
- این بسته فقط **افزودن/جایگزینی** است؛ **هیچ فایلی حذف نمی‌شود** و به پنج دامنهٔ دیگر، `server.js`، `app.js`، `db.js`، `env.js` و `scripts/` دست نمی‌زند.
- این پوشه در گیت‌هاب فقط نسخهٔ مرجع است؛ مقصد واقعی، `public/` روی سرور است (نه `public/` داخل همین ریپو).

## ۱) هر فایل کجا می‌رود

### فایل‌های ریشه

| فایل در این پوشه | مسیر مقصد روی سرور | وضعیت | توضیح |
|---|---|---|---|
| `build/greece-design-v2.css` | `public/build/greece-design-v2.css` | **جدید** | لایهٔ دیزاین v2 (۳۱٬۹۶۲ بایت) |
| `index.html` | `public/index.html` | **جایگزین** | همان پوستهٔ فعلی صفحهٔ اصلی + یک `<link>` به CSS؛ محتوا تغییر نکرده |
| `404.html` | `public/404.html` | **جدید** | صفحهٔ ۴۰۴ استاتیک (اگر اپ آن را نخواند، بی‌اثر و بی‌خطر است) |

### ۳۱ صفحهٔ مسیرها

هر فایل `index.html` در **همان مسیر هم‌نام خودش** روی سرور می‌نشیند:

| فایل در این پوشه | مسیر مقصد روی سرور |
|---|---|
| `index.html` در ریشهٔ پوشه‌های زیر | `public/` + همان مسیر |
| `cities/compare/index.html` | `public/cities/compare/index.html` |
| `deadlines/index.html` | `public/deadlines/index.html` |
| `directory/index.html` | `public/directory/index.html` |
| `emergency/index.html` | `public/emergency/index.html` |
| `events/index.html` | `public/events/index.html` |
| `glossary/index.html` | `public/glossary/index.html` |
| `map/index.html` | `public/map/index.html` |
| `mistakes/index.html` | `public/mistakes/index.html` |
| `official/index.html` | `public/official/index.html` |
| `rahnama/index.html` | `public/rahnama/index.html` |
| `rahnama/afm/index.html` | `public/rahnama/afm/index.html` |
| `rahnama/amka/index.html` | `public/rahnama/amka/index.html` |
| `rahnama/eqamat/index.html` | `public/rahnama/eqamat/index.html` |
| `rahnama/kar/index.html` | `public/rahnama/kar/index.html` |
| `rahnama/kodak/index.html` | `public/rahnama/kodak/index.html` |
| `rahnama/maskan/index.html` | `public/rahnama/maskan/index.html` |
| `rahnama/panahandegi/index.html` | `public/rahnama/panahandegi/index.html` |
| `rahnama/zaban/index.html` | `public/rahnama/zaban/index.html` |
| `routes/digital-nomad/index.html` | `public/routes/digital-nomad/index.html` |
| `routes/family/index.html` | `public/routes/family/index.html` |
| `routes/fip/index.html` | `public/routes/fip/index.html` |
| `routes/golden-visa/index.html` | `public/routes/golden-visa/index.html` |
| `routes/student/index.html` | `public/routes/student/index.html` |
| `routes/work/index.html` | `public/routes/work/index.html` |
| `scams/index.html` | `public/scams/index.html` |
| `study/index.html` | `public/study/index.html` |
| `tools/assess/index.html` | `public/tools/assess/index.html` |
| `tools/checklist/index.html` | `public/tools/checklist/index.html` |
| `tools/cost/index.html` | `public/tools/cost/index.html` |
| `tools/permit-reminder/index.html` | `public/tools/permit-reminder/index.html` |
| `tools/wizard/index.html` | `public/tools/wizard/index.html` |

اگر پوشه‌ای روی سرور وجود نداشت، همان مسیر را بسازید (مثلاً `public/tools/assess/`). اگر پنل پرسید «پوشه جایگزین شود؟»، فقط merge/overwrite کنید، نه حذف پوشه.

## ۲) چک‌لیست آپلود دستی

**قبل از شروع — بکاپ:**

- [ ] از `public/index.html` یک کپی بگیرید (مثلاً `index.html.bak-<تاریخ>`).
- [ ] اگر مسیرهای مقصد از قبل `index.html` دارند، همان‌ها را هم کپی کنید.
- [ ] خروجی `public/build/` را (اگر وجود دارد) کامل دانلود کنید.
- [ ] مطمئن شوید روی سرویس اشتباهی نیستید: `nodejs-oym5tv` و پوشهٔ `greece-iran.ir`.

**آپلود (به همین ترتیب):**

- [ ] ۱. `build/greece-design-v2.css` → `public/build/`.
- [ ] ۲. ۳۱ فایل مسیر، هر کدام در پوشهٔ هم‌نام خودش.
- [ ] ۳. `404.html` → ریشهٔ `public/`.
- [ ] ۴. `index.html` بسته → ریشهٔ `public/` (آخر از همه، تا دیزاین وقتی کامل است فعال شود).
- [ ] هیچ فایل یا پوشه‌ای را حذف نکنید؛ `server.js`، `app.js`، `db.js`، `env.js` و `scripts/` را لمس نکنید.

**بررسی بعد از آپلود:**

- [ ] `https://greece-iran.ir/build/greece-design-v2.css` با کد ۲۰۰ و حجم ۳۱٬۹۶۲ بایت باز می‌شود.
- [ ] صفحهٔ اصلی با `Ctrl+Shift+R` (و پاک‌کردن کش CDN) ظاهر جدید را نشان می‌دهد و سرریز افقی ندارد.
- [ ] پنج مسیر نمونه باز می‌شوند و هر کدام `<title>` و `canonical` خودشان را دارند: `/rahnama/afm/`، `/rahnama/eqamat/`، `/tools/cost/`، `/routes/golden-visa/`، `/emergency/`.
- [ ] در حالت بدون جاوااسکریپت (یا `view-source`)، متن اختصاصی همان مسیر داخل `<noscript>` دیده می‌شود.
- [ ] با جاوااسکریپت روشن، اپ مثل قبل رندر می‌شود (متن تکراری اضافه نشده).
- [ ] دارک‌مود و موبایل (عرض ~۳۷۵px) درست‌اند؛ کنسول مرورگر خطا و تصویر شکسته ندارد.
- [ ] پنج دامنهٔ دیگر و مسیرهای آپلود/فرم‌ها دست‌نخورده کار می‌کنند.

## ۳) بازگشت (Rollback)

سرور را ری‌استارت نکنید؛ این‌ها فایل‌های استاتیک‌اند و بعد از بازگردانی، فقط کش مرورگر/CDN را پاک کنید.

- [ ] `public/index.html` را از بکاپ برگردانید (یا از `greece-iran-fix/home-shell.original.html` استفاده کنید).
- [ ] فایل‌های **جدید** را حذف کنید: `public/build/greece-design-v2.css`، `public/404.html` و ۳۱ صفحهٔ مسیر که قبلاً وجود نداشتند.
- [ ] اگر از مسیر مقصد نسخهٔ قبلی داشتید، همان بکاپ را جایگزین کنید؛ اگر نداشتید، فایل افزوده‌شده را حذف کنید.
- [ ] یک‌بار `https://greece-iran.ir/rahnama/afm/` و صفحهٔ اصلی را با کش خالی باز کنید و مطمئن شوید به ظاهر قبلی برگشته‌اند.
- [ ] هیچ بکاپی از دامنه‌های دیگر را دست نزنید؛ این بسته چیزی از آن‌ها تغییر نداده است.

> گام‌به‌گام تصویری و روش جایگزین FTP در `greece-iran-fix/UPLOAD-GUIDE.md` (بیرون این پوشه) آمده است.
