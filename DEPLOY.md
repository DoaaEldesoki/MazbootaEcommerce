# النشر التلقائي على Namecheap

أي `git push` على فرع `main` بيعمل build للموقع ويرفعه لوحده على Namecheap (ملف `.github/workflows/deploy.yml`).

## إعداد لمرة واحدة

1. **حساب FTP من cPanel**: Namecheap > Manage > cPanel > FTP Accounts. اعمل حساب (يفضل مخصص للنشر).
   - لو الدومين الأساسي: الفولدر `public_html/`. لو دومين فرعي أو إضافي: الفولدر بتاعه (مثلاً `public_html/mazboota.net/`).
2. **على GitHub**: الريبو > Settings > Secrets and variables > Actions > New repository secret. أضف:
   - `FTP_SERVER`: اسم السيرفر (اللي ظاهر في FTP Accounts، غالبًا `ftp.دومينك.com`)
   - `FTP_USERNAME`
   - `FTP_PASSWORD`
   - `FTP_DIR` (اختياري): فولدر الموقع لو مش `public_html/`. لازم ينتهي بـ `/`.
3. اعمل `git push` على `main`، أو شغّل الـ workflow يدويًا من تبويب Actions (Deploy to Namecheap > Run workflow).

## ملاحظات

- الباسوردات في Secrets بس، مش في الكود.
- `public/.htaccess` بيخلّي الصفحات الداخلية (مثل `/product/4`) تفتح عند الريفريش.
- الأوردرات بتروح لـ Google Apps Script زي ما هي، مفيش تغيير.
- لو FTPS فشل من GitHub، جرّب تغيير `protocol` في الـ workflow لـ `ftp` (أقل أمانًا) أو راجع الدعم.
