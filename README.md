# ASTRA LAB

**Explore. Investigate. Understand.** — A bilingual (English / العربية) astronomy and astrophysics learning platform.

---

## بالعربي — ابدئي من هنا

### التشغيل على Windows
1. افتحي مجلد `astra-lab` نفسه في VS Code (هو الذي يحتوي على `package.json`).
2. من القائمة: **Terminal ← New Terminal**.
3. اكتبي مرة واحدة فقط:
   ```
   npm install
   ```
4. ثم شغّلي الموقع:
   ```
   npm run dev
   ```
5. افتحي المتصفح على: **http://localhost:3000** (يفتح النسخة الإنجليزية، والعربية على `/ar`).
6. للإيقاف: اضغطي `Ctrl + C` في الطرفية.

### أوامر مهمة
| الأمر | وظيفته |
|---|---|
| `npm run dev` | تشغيل الموقع أثناء التطوير |
| `npm test` | تشغيل اختبارات فيزياء محقّق المدارات (14 اختبارًا) |
| `npm run typecheck` | فحص أخطاء TypeScript |
| `npm run build` | بناء نسخة الإنتاج (يجب أن ينجح قبل أي نشر) |

المتطلبات: Node.js الإصدار 22.18 أو أحدث (الاختبارات تشغّل TypeScript مباشرة).

### ما الموجود في الموقع
- **ثنائي اللغة بالكامل**: ‎`/en` و‎`/ar`، مع اتجاه RTL حقيقي للعربية، وزر تبديل اللغة يحافظ على الصفحة نفسها.
- **الصفحة الرئيسية، الأكاديمية، صفحات المسارات الثلاثة** (15 وحدة).
- **الدرس الأول كاملًا** (`/learn/observing-the-sky`): أهداف، شرح، مفردات، مثال محلول، **مستكشف تفاعلي للارتفاع والسمت**، نشاط، سجل ملاحظة قابل للطباعة، مفاهيم خاطئة، **اختبار تفاعلي بتفسير لكل إجابة**، مراجع.
- **محقّق المدارات M001**: نموذج فيزيائي عددي حقيقي (Velocity-Verlet) مع مقارنة بالمدار التحليلي، ومراقبة حفظ الطاقة، ومراحل المهمة التسع، وجدول أدلة، وتصدير CSV، وتقرير للطباعة.
- **M002 وM003**: صفحات تشرح ما يجب توثيقه قبل فتحهما (لم تُخترع أي بيانات).
- **المحاكيات** (أصلية مقابل خارجية)، **المكتبة** (29 مصدرًا مع بحث وتصفية)، **المسرد** (25 مصطلحًا)، **الأدلة** (6)، **عن المنصة**، **الخصوصية**.

### ما زال مطلوبًا (بأمانة)
- مراجعة علمية ومراجعة للغة العربية لكل المحتوى (كل المحتوى مُعلَّم «مسودة»).
- مراجعة فيزيائية مستقلة لنموذج M001 — انظري `docs/M001_VALIDATION.md`.
- كتابة بقية الدروس (14 وحدة).
- اختيار بيانات M002 وتدقيق هدف TESS للمهمة M003.
- اختبار يدوي لإمكانية الوصول، وتجربة مع 5–10 متعلّمين، ثم النشر.

> ملاحظة: النص العربي للدرس الأول حُوّل من العامية المصرية في ملف الدرس الأصلي إلى العربية الفصحى المبسّطة لتناسب موقعًا تعليميًا عامًا. يُرجى أن يراجعه المراجع اللغوي.

---

## English

### Run it
```bash
npm install
npm run dev      # http://localhost:3000  (/en and /ar)
npm test         # M001 physics validation suite (node:test, 14 tests)
npm run typecheck
npm run build
```
Requires Node.js ≥ 22.18 (tests run TypeScript directly via Node type stripping).

### Structure
```
app/[lang]/             Locale-routed pages (en | ar), html lang/dir set per locale
  academy/[path]/       Learning-path overviews
  learn/[lesson]/       Lesson pages (structured, bilingual)
  missions/[mission]/   M001 workspace; M002/M003 plans
  simulations/ library/ glossary/ guides/ about/ privacy/
components/             UI (header, footer, badges), lesson widgets, orbit workspace + SVG charts
content/lessons/        Lesson content as typed bilingual modules
data/                   curriculum, missions, tools, sources, glossary, guides (stable IDs)
lib/                    i18n helpers and shared UI strings
models/orbit/           M001 physics model — framework-free, unit-tested
tests/                  node:test validation suite for the model
docs/                   Validation record
```

### Principles built in
- Every user-facing string exists in both languages (`L = { en, ar }`); Arabic is true RTL using logical CSS properties.
- Data outputs are labelled **Observed / Simulated / Synthetic**; model limits are shown next to the tool.
- No accounts, analytics or storage — mission data stays in the tab (CSV / print to keep).
- Status labels are honest: nothing is called reviewed or validated before it is.
- Accessibility target WCAG 2.2 AA: skip link, visible focus, labelled controls, keyboard operation, text alternatives and data tables for charts, reduced-motion support.
