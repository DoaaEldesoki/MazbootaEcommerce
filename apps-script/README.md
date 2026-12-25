# تشغيل رسايل تأكيد الطلب

الموقع بيبعت الأوردر لـ Google Apps Script. الإيميل والواتساب لازم يتبعتوا من هناك، مش من الموقع.

## أولًا: الإيميل

1. افتح مشروع Apps Script اللي بيستقبل الأوردرات (script.google.com).
2. من **Files** اضغط **+** ثم **Script**، وسمّيه `order-confirmations`، والصق فيه محتوى `order-confirmations.gs`.
3. في دالة `doPost` الموجودة، بعد السطر اللي بيحفظ الأوردر في الشيت، ضيف:

   ```js
   sendConfirmations(JSON.parse(e.postData.contents));
   ```

4. في `testConfirmations` اكتب إيميلك وموبايلك، واختار الدالة واضغط **Run**، ووافق على الصلاحيات.
5. **Deploy** ثم **Manage deployments** ثم ✏️ ثم **Version: New version** ثم **Deploy**.
   (كده رابط الموقع بيفضل زي ما هو. لو عملت New deployment الرابط هيتغير.)

حساب Gmail العادي ليه حد يومي للإرسال من السكريبت (حوالي 100 إيميل).

## ثانيًا: الواتساب

محتاج **WhatsApp Business Platform (Cloud API)** من Meta. تطبيق واتساب العادي أو Business مايبعتش تلقائيًا من السكريبت.

1. من developers.facebook.com اعمل App وضيف له WhatsApp، وسجّل رقم للشركة.
2. من WhatsApp Manager اعمل Template اسمه `mazboota_order_confirm`، نوعه **Utility**، باللغة `ar_EG` (Arabic Egypt) (فيه 3 متغيرات وزرارين Quick reply):

   **ar**
   ```
   أهلًا {{1}}، طلبك رقم {{2}} من مظبوطة اتأكد. الإجمالي {{3}} كاش عند الاستلام.
   ```
   **en**
   ```
   Hello {{1}}, your Mazboota order {{2}} is confirmed. Total {{3}}, cash on delivery.
   ```

3. استنى Meta توافق على الـ Template.
4. في Apps Script: **Project Settings** ثم **Script properties**، وضيف `WHATSAPP_TOKEN` (توكن دائم). الـ Phone Number ID متسجل في الكود بالفعل.
   التوكن يتكتب هناك بس. متحطهوش في كود الموقع ولا تبعته لحد.
5. شغّل `testConfirmations` تاني.

رسايل Meta دي ليها تكلفة على كل رسالة.

## بعد ما تتأكد إن الرسايل بتوصل

في `src/data/store.js` خلي `email` أو `whatsapp` بـ `true`، عشان شاشة الإيصال تقول للعميل إن الرسالة اتبعتت. طول ما هي `false` الشاشة بتقول "هنتواصل معاك لتأكيد الطلب".

الموقع مش بيعرف رد السكريبت، فلو رسالة فشلت هتلاقيها في **Executions** في Apps Script.
