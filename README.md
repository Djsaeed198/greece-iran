# یونان‌نشین — greece-iran.ir

سایت فارسی راهنمای زندگی، اقامت و امور اداری در یونان. اپ React (Vite) که با Express سرو می‌شود.

- دامنه: https://greece-iran.ir
- سلامت سرویس: https://greece-iran.ir/api/health
- مسیرهای اپ: ۴۲ مسیر (فهرست در `public/routes.json` و `public/sitemap.xml`)

## ساختار

```
server.js      سرور Express: فایل‌های بیلد + fallback تک‌صفحه‌ای + /api/health
package.json   وابستگی‌ها و دستور اجرا (npm start)
public/        پوستهٔ اپ، routes.json، sitemap، robots و manifest
```

فایل‌های دودویی بیلد (`public/build/*.js|css|woff2` و `public/assets/*`) حجم زیادی دارند و
در همین مخزن داخل `greece-spa-dist.zip` هستند؛ محتوای آن همان `public/` است:

```bash
unzip greece-spa-dist.zip -d public   # بازسازی کامل پوشهٔ public
```

## اجرای محلی

```bash
npm install
PORT=3000 npm start
```

سپس http://localhost:3000

## استقرار

سایت روی سرویس NodeJS چابکان و در کنار بقیه دامنه‌ها اجرا می‌شود: در بستهٔ انتشار
چنددامنه‌ای، `app.js` درخواست‌های `greece-iran.ir` و `www.greece-iran.ir` را از پوشهٔ
`greece-iran.ir/public` سرو می‌کند. مسیرهای واقعی از `routes.json` خوانده می‌شوند و
مسیر ناشناخته به‌جای ۲۰۰، کد ۴۰۴ می‌گیرد.
