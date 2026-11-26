# AM LIMO — Airport Transfer Booking Website 🚗

A responsive booking website for **AM LIMO**, a premium chauffeur and airport-transfer company in Belgium.
**Live:** https://am-limo.com

![Home](screenshots/01-home-desktop.png)

## Features
- Quick booking form on the home page: pick-up / drop-off, date, time, vehicle class and contact details
- Address autocomplete limited to Belgium (Geoapify)
- Booking confirmation sent straight to WhatsApp
- Vehicle classes: Economy, Van and VIP, with passengers and luggage per class
- 3 languages (English, French, Dutch) and light / dark mode
- Fully responsive (mobile, tablet, desktop) with smooth animations and a cinematic intro

## Tech stack
React · TypeScript · Vite · Tailwind CSS · Framer Motion · react-i18next

## Screenshots
| Booking | Fleet | Mobile |
|---|---|---|
| ![](screenshots/02-booking-form.png) | ![](screenshots/03-fleet.png) | ![](screenshots/04-home-mobile.png) |

## Run locally
```bash
npm install
cp .env.example .env   # add your own Geoapify key
npm run dev
```

## My role
Designed the UI/UX and built the whole site for a real client, from layout to deployment (delivered October 2026).

---
# AM-LIMO



<!-- ================================================================== -->
<!-- GEOAPIFY AUTOCOMPLETE SETUP                                        -->
<!-- ================================================================== -->

## Geoapify Autocomplete (Belgium Only)

This project uses the **Geoapify Geocoding Autocomplete API** to provide address,
restaurant, airport, company and landmark autocomplete on the **From** and **To**
booking fields. The autocomplete is restricted to Belgian locations only
(`filter=countrycode:be`).

### Files involved

- `public/assets/js/geoapify-autocomplete.js` — autocomplete engine
- `index.html` — script tag that loads the engine
- `src/components/Hero.tsx`
- `src/components/BookingModal.tsx`
- `src/pages/BookingPage.tsx`

### How to get a Geoapify API key

1. **Open the Geoapify website**
   - Visit: https://www.geoapify.com/
   - Sign up or sign in.

2. **Create a new project**
   - From your dashboard, create a new project, for example: `AM LIMO Website`.

3. **Copy the API key**
   - Geoapify will generate an API key for the project.
   - Copy the key.

4. **Add the key to the project**
   - Open `public/assets/js/geoapify-autocomplete.js`.
   - Replace the value at the top of the file:
     ```javascript
     const GEOAPIFY_API_KEY = 'YOUR_API_KEY';
     ```

5. **Restrict the API key (strongly recommended)**
   - In the Geoapify dashboard, open the key settings.
   - Under **HTTP referrers**, add your website domains, for example:
     - `https://www.am-limo.com/*`
     - `https://am-limo.com/*`
   - Save the restrictions.

6. **Build and deploy**
   - Run the build command:
     ```bash
     npm run build
     ```
   - Upload the contents of the `dist/` folder to your hosting server.

### Behaviour

- Search starts after typing **2 or more characters**.
- Requests are debounced by **300 ms**.
- Results are rendered in a custom dropdown (`<ul class="geoapifydropdown">`).
- Each suggestion shows the place **name** in bold, the **formatted address**
  in small grey text, and an icon based on the place **category**.
- Matching text is highlighted in the brand colour.
- Selecting a suggestion fills the visible input with `properties.formatted` and
  stores `place_id`, `formatted_address`, `lat` and `lng` in hidden fields.
- The variables `fromIsValid` and `toIsValid` are set to `true` only on selection.
  If the user edits the input after selecting, validity is reset to `false`.
- On form submit, if either field is invalid, the submit is blocked and the error
  message **"Please select a location from the suggestions list in Belgium"** is shown.
- The WhatsApp message includes the selected formatted address and `lat,lng`
  coordinates for both the From and To locations.

<!-- ================================================================== -->
<!-- إعداد Geoapify Autocomplete                                        -->
<!-- ================================================================== -->

## إعداد Geoapify Autocomplete (بلجيكا فقط)

يستخدم هذا المشروع الآن **Geoapify Geocoding Autocomplete API** لتوفير ميزة
الإكمال التلقائي لحقول الحجز **من** و**إلى**. تشمل الاقتراحات العناوين والمطاعم
والمطارات والشركات والمعالم، مع تقييد النتائج على المواقع البلجيكية فقط
(`filter=countrycode:be`).

### الملفات المعنية

- `public/assets/js/geoapify-autocomplete.js` — محرك الإكمال التلقائي
- `index.html` — وسم تحميل السكربت
- `src/components/Hero.tsx`
- `src/components/BookingModal.tsx`
- `src/pages/BookingPage.tsx`

### كيفية الحصول على مفتاح Geoapify API

1. **فتح موقع Geoapify**
   - افتح الرابط التالي: https://www.geoapify.com/
   - قم بإنشاء حساب جديد أو تسجيل الدخول.

2. **إنشاء مشروع جديد**
   - من لوحة التحكم، أنشئ مشروعًا جديدًا (مثلاً: `AM LIMO Website`).

3. **نسخ مفتاح API**
   - سيقوم Geoapify بإنشاء مفتاح API للمشروع.
   - انسخ المفتاح.

4. **إضافة المفتاح إلى المشروع**
   - افتح ملف `public/assets/js/geoapify-autocomplete.js`.
   - استبدل القيمة في أعلى الملف:
     ```javascript
     const GEOAPIFY_API_KEY = 'YOUR_API_KEY';
     ```

5. **تقييد المفتاح (موصى به بشدة)**
   - في لوحة تحكم Geoapify، افتح إعدادات المفتاح.
   - ضمن **HTTP referrers**，أضف نطاق موقعك، مثلاً:
     - `https://www.am-limo.com/*`
     - `https://am-limo.com/*`
   - احفظ القيود.

6. **بناء ونشر الموقع**
   - شغّل أمر البناء:
     ```bash
     npm run build
     ```
   - ارفع محتويات مجلد `dist/` إلى خادم الاستضافة.

### طريقة العمل

- يبدأ البحث بعد كتابة **حرفين أو أكثر**.
- الطلبات تُرسل بعد تأخير **300 مللي ثانية** (debounce).
- تُعرض النتائج في قائمة منسدلة مخصصة (`<ul class="geoapifydropdown">`).
- كل اقتراح يعرض **اسم** المكان بخط عريض، و**العنوان الكامل** بلون رمادي صغير،
  وأيقونة حسب **تصنيف** المكان.
- النص المتطابق يُبرز بلون العلامة التجارية.
- عند اختيار اقتراح، يُملأ الحقل الظاهر بـ `properties.formatted` ويُحفظ
  `place_id` و`formatted_address` و`lat` و`lng` في حقول مخفية.
- المتغيران `fromIsValid` و`toIsValid` يصبحان `true` فقط عند الاختيار من القائمة.
  إذا قام المستخدم بتعديل الحقل بعد الاختيار، تُعاد القيمة إلى `false`.
- عند إرسال النموذج، إذا كان أحد الحقلين غير صالح، يتم منع الإرسال وإظهار رسالة
  الخطأ **"Please select a location from the suggestions list in Belgium"**.
- رسالة WhatsApp تتضمن العنوان الكامل وإحداثيات `lat,lng` لكل من نقطة الانطلاق
  والوجهة.
