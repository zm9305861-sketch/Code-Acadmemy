const COURSES = {};

COURSES.html = {
  id: "html", name: "HTML", desc: "هيكل صفحات الويب", icon: "🌱", badge: "badge-html",
  levels: [
    {
      title: "مقدمة في HTML وبنية الصفحة",
      explanation: `<h3>هيكل صفحة HTML</h3><p>الكود ده بيعمل صفحة كاملة، وكل سطر ليه دور:</p>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="ar" dir="rtl"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;صفحتي&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;مرحباً&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>&lt;!DOCTYPE html&gt;</code>: بيقول للمتصفح إن الملف صفحة HTML5، ومش بيظهر حاجة.</li>
<li><code>&lt;html lang="ar" dir="rtl"&gt;</code>: بيغلف الصفحة كلها، وبيقول إن اللغة عربية والكتابة من اليمين.</li>
<li><code>&lt;head&gt;</code>: بيفتح قسم المعلومات (مش بيظهر للمستخدم).</li>
<li><code>&lt;meta charset="UTF-8"&gt;</code>: بيخلي الحروف العربية تظهر صح.</li>
<li><code>&lt;title&gt;صفحتي&lt;/title&gt;</code>: بيحط اسم "صفحتي" في تبويب المتصفح.</li>
<li><code>&lt;body&gt;</code>: بيفتح المحتوى اللي بيظهر للمستخدم.</li>
<li><code>&lt;h1&gt;مرحباً&lt;/h1&gt;</code>: بيعرض عنوان كبير اسمه "مرحباً".</li>
</ul>
<p><strong>النتيجة:</strong> تبويب اسمه "صفحتي"، وعنوان كبير في الصفحة اسمه "مرحباً".</p>
<div class="note">⚠️ ملاحظة: الوسوم اللي بتتفتح لازم تتقفل. <code>&lt;body&gt;</code> بيتقفل بـ <code>&lt;/body&gt;</code>.</div>`,
      questions: [
        { type: "mcq", q: "ما الاختصار الصحيح لـ HTML؟", o: ["HyperText Markup Language", "High Tech Modern Language", "Hyperlink Text Management", "Home Tool Markup"], a: 0 },
        { type: "mcq", q: "أي وسم يمثل الجذر الأساسي لصفحة HTML؟", o: ["&lt;body&gt;", "&lt;html&gt;", "&lt;head&gt;", "&lt;root&gt;"], a: 1 },
        { type: "mcq", q: "أين يوضع المحتوى المرئي للمستخدم؟", o: ["داخل &lt;head&gt;", "داخل &lt;body&gt;", "داخل &lt;title&gt;", "خارج &lt;html&gt;"], a: 1 },
        { type: "mcq", q: "ما وظيفة <code>charset=\"UTF-8\"</code>؟", o: ["تغيير لون الصفحة", "ضمان عرض الأحرف العربية", "إضافة صورة", "تحديد العنوان"], a: 1 },
        { type: "mcq", q: "كيف يُكتب تعليق في HTML؟", o: ["// تعليق", "# تعليق", "&lt;!-- تعليق --&gt;", "/* تعليق */"], a: 2 },
        { type: "code", lang: "html", q: "اكتب عنصر h1 يحتوي على أي نص تختاره", keywords: ["<h1>", "</h1>"], hint: "مثال: <h1>مرحباً</h1>", starter: "<h1></h1>" },
        { type: "code", lang: "html", q: "اكتب فقرة p فيها أي نص", keywords: ["<p>", "</p>"], hint: "مثال: <p>فقرة</p>", starter: "<p></p>" }
      ],
      altQuestions: [
        { type: "mcq", q: "HTML هي لغة:", o: ["برمجة", "توصيف", "قواعد بيانات", "شبكات"], a: 1 },
        { type: "mcq", q: "العنصر الذي يشمل كل الصفحة:", o: ["&lt;body&gt;", "&lt;html&gt;", "&lt;main&gt;", "&lt;all&gt;"], a: 1 },
        { type: "mcq", q: "<code>&lt;title&gt;</code> يوجد بداخل:", o: ["body", "head", "footer", "main"], a: 1 },
        { type: "mcq", q: "ملف HTML يُحفظ بامتداد:", o: [".exe", ".html", ".py", ".css"], a: 1 },
        { type: "mcq", q: "للتعليقات في HTML نستخدم:", o: ["//", "#", "&lt;!-- --&gt;", "**"], a: 2 },
        { type: "code", lang: "html", q: "اكتب عنصر h2 بأي نص", keywords: ["<h2>", "</h2>"], hint: "<h2>عنوان</h2>", starter: "<h2></h2>" },
        { type: "code", lang: "html", q: "اكتب div بأي نص", keywords: ["<div>", "</div>"], hint: "<div>محتوى</div>", starter: "<div></div>" }
      ]
    },
    {
      title: "النصوص والعناوين",
      explanation: `<h3>العناوين والفقرات والتنسيق</h3>
<pre><code>&lt;h1&gt;دليل تعلم HTML&lt;/h1&gt;
&lt;p&gt;الفقرة دي فيها &lt;strong&gt;كلمة مهمة&lt;/strong&gt; و&lt;em&gt;كلمة مايلة&lt;/em&gt;.&lt;/p&gt;
&lt;p&gt;معادلة الماء H&lt;sub&gt;2&lt;/sub&gt;O&lt;/p&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>&lt;h1&gt;</code>: عنوان أكبر حجم، ومهم جداً للموضوع الرئيسي.</li>
<li><code>&lt;p&gt;</code>: فقرة، والمتصفح بيحط مسافة قبلها وبعدها.</li>
<li><code>&lt;strong&gt;كلمة مهمة&lt;/strong&gt;</code>: بيكتب الكلمة غامقة وبيقول إنها مهمة.</li>
<li><code>&lt;em&gt;كلمة مايلة&lt;/em&gt;</code>: بيكتب الكلمة مايلة للتأكيد.</li>
<li><code>&lt;sub&gt;2&lt;/sub&gt;</code>: بيكتب الرقم 2 تحت السطر، يعني H₂O.</li>
</ul>
<p><strong>النتيجة:</strong> عنوان كبير، وفقرة فيها كلمة غامقة وكلمة مايلة، وفقرة فيها معادلة الماء.</p>
<div class="tip">💡 استخدم <code>strong</code> للأهمية، و<code>b</code> لو عايز غامق من غير أهمية.</div>`,
      questions: [
        { type: "mcq", q: "كم مستوى للعناوين في HTML؟", o: ["3", "4", "6", "9"], a: 2 },
        { type: "mcq", q: "أي عنوان هو الأكبر حجماً؟", o: ["h1", "h6", "h3", "h4"], a: 0 },
        { type: "mcq", q: "الفرق بين &lt;b&gt; و&lt;strong&gt;:", o: ["لا فرق", "b شكلية وstrong دلالية", "strong شكلية وb دلالية", "strong لا تعمل"], a: 1 },
        { type: "mcq", q: "&lt;mark&gt; يُستخدم لـ:", o: ["شطب النص", "تمييز النص بخلفية", "تكبير النص", "إخفاء النص"], a: 1 },
        { type: "mcq", q: "&lt;sub&gt; يُظهر النص:", o: ["عالياً", "سفلياً", "كبيراً", "صغيراً"], a: 1 },
        { type: "code", lang: "html", q: "اكتب strong بأي نص", keywords: ["<strong>", "</strong>"], hint: "<strong>مهم</strong>", starter: "<strong></strong>" },
        { type: "code", lang: "html", q: "اكتب em بأي نص", keywords: ["<em>", "</em>"], hint: "<em>تأكيد</em>", starter: "<em></em>" }
      ],
      altQuestions: [
        { type: "mcq", q: "أصغر عنوان هو:", o: ["h1", "h3", "h6", "h2"], a: 2 },
        { type: "mcq", q: "وسم الفقرة:", o: ["&lt;div&gt;", "&lt;p&gt;", "&lt;span&gt;", "&lt;b&gt;"], a: 1 },
        { type: "mcq", q: "&lt;em&gt; تعني:", o: ["تأكيد دلالي", "حذف", "عريض", "صغير"], a: 0 },
        { type: "mcq", q: "&lt;del&gt; يُظهر النص:", o: ["عريضاً", "مشطوباً", "ملوناً", "مائلاً"], a: 1 },
        { type: "mcq", q: "سطر أفقي:", o: ["&lt;hr&gt;", "&lt;line&gt;", "&lt;br&gt;", "&lt;div&gt;"], a: 0 },
        { type: "code", lang: "html", q: "اكتب mark بأي نص", keywords: ["<mark>", "</mark>"], hint: "<mark>مهم</mark>", starter: "<mark></mark>" },
        { type: "code", lang: "html", q: "اكتب h3 بأي نص", keywords: ["<h3>", "</h3>"], hint: "<h3>عنوان</h3>", starter: "<h3></h3>" }
      ]
    },
    {
      title: "الروابط والصور",
      explanation: `<h3>الروابط والصور</h3>
<pre><code>&lt;a href="https://example.com" target="_blank" rel="noopener"&gt;زيارة الموقع&lt;/a&gt;
&lt;img src="qahwa.jpg" alt="كوباية قهوة" width="300"&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>&lt;a href="..."&gt;</code>: بيحول النص "زيارة الموقع" لرابط، ولما يتضغط يفتح الموقع.</li>
<li><code>target="_blank"</code>: الرابط يفتح في تبويب جديد بدل ما يقفل الصفحة الحالية.</li>
<li><code>rel="noopener"</code>: بيحمي الصفحة الجديدة من إنها تتحكم في الصفحة الأصلية.</li>
<li><code>&lt;img src="qahwa.jpg"&gt;</code>: بيعرض الصورة اللي اسمها qahwa.jpg، لازم تكون في نفس المجلد.</li>
<li><code>alt="كوباية قهوة"</code>: وصف للصورة، بيتقري لقارئ الشاشة، وبيظهر لو الصورة ما اتحمّلتش.</li>
<li><code>width="300"</code>: بيحدد عرض الصورة 300 بكسل.</li>
</ul>
<p><strong>النتيجة:</strong> رابط أزرق بيفتح الموقع في تبويب جديد، وصورة بعرض 300 بكسل.</p>
<div class="note">⚠️ <code>img</code> وسم فاضي، ماتكتبش <code>&lt;/img&gt;</code>.</div>`,
      questions: [
        { type: "mcq", q: "الخاصية التي تحدد وجهة الرابط:", o: ["src", "href", "url", "to"], a: 1 },
        { type: "mcq", q: "فتح الرابط في تبويب جديد:", o: ["_self", "_blank", "_new", "new"], a: 1 },
        { type: "mcq", q: "خاصية target=\"_blank\" لازم معاها:", o: ["rel=\"noopener\"", "download", "href", "id"], a: 0 },
        { type: "mcq", q: "download تعمل إيه؟", o: ["تحميل الملف بدل فتحه", "تعطيل الرابط", "تكراره", "حذفه"], a: 0 },
        { type: "mcq", q: "alt وظيفتها:", o: ["نص بديل للصورة", "حجم الصورة", "لونها", "مسارها"], a: 0 },
        { type: "code", lang: "html", q: "اكتب رابط a يحتوي على href=\"#\" وأي نص", keywords: ["<a ", "href=", "</a>"], hint: "<a href=\"#\">اضغط</a>", starter: "<a href=\"#\"></a>" },
        { type: "code", lang: "html", q: "اكتب صورة img فيها src و alt", keywords: ["<img", "src=", "alt="], hint: "<img src=\"a.jpg\" alt=\"صورة\">", starter: "<img src=\"\" alt=\"\">" }
      ],
      altQuestions: [
        { type: "mcq", q: "href تعني:", o: ["وجهة الرابط", "مصدر الصورة", "الخاصية", "اللون"], a: 0 },
        { type: "mcq", q: "src تعني:", o: ["مصدر الصورة", "الوجهة", "الرابط", "الحدث"], a: 0 },
        { type: "mcq", q: "mailto: تُفتح لـ:", o: ["البريد الإلكتروني", "الاتصال", "الصورة", "الموقع"], a: 0 },
        { type: "mcq", q: "<img> وسم:", o: ["ذاتي (لا يُغلق)", "مزدوج", "مفتوح", "لا شيء"], a: 0 },
        { type: "mcq", q: "alt وصف دقيق وليس:", o: ["\"صورة\"", "\"قطة\"", "\"شعار\"", "\"رسم\""], a: 0 },
        { type: "code", lang: "html", q: "اكتب img يحتوي على src", keywords: ["<img", "src="], hint: "<img src=\"a.jpg\">", starter: "<img src=\"\">" },
        { type: "code", lang: "html", q: "اكتب a يحتوي على href", keywords: ["<a ", "href=", "</a>"], hint: "<a href=\"#\">نص</a>", starter: "<a href=\"#\"></a>" }
      ]
    },
    {
      title: "القوائم",
      explanation: `<h3>القوائم</h3>
<pre><code>&lt;ul&gt;
  &lt;li&gt;قهوة&lt;/li&gt;
  &lt;li&gt;شاي&lt;/li&gt;
&lt;/ul&gt;

&lt;ol start="5"&gt;
  &lt;li&gt;خطوة خامسة&lt;/li&gt;
  &lt;li&gt;خطوة سادسة&lt;/li&gt;
&lt;/ol&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>&lt;ul&gt;</code>: قائمة نقطية، بتعرض العناصر من غير ترتيب.</li>
<li><code>&lt;li&gt;قهوة&lt;/li&gt;</code>: عنصر واحد في القائمة.</li>
<li><code>&lt;ol start="5"&gt;</code>: قائمة مرقمة، وبيبدأ العد من 5 بدل 1.</li>
<li><code>&lt;li&gt;خطوة خامسة&lt;/li&gt;</code>: بيكتب الرقم 5 تلقائياً قدامه.</li>
</ul>
<p><strong>النتيجة:</strong> قائمة نقط فيها قهوة وشاي، وقائمة مرقمة تبدأ بـ 5 و6.</p>
<div class="note">⚠️ <code>li</code> لازم يكون مباشرة جوه <code>ul</code> أو <code>ol</code>.</div>`,
      questions: [
        { type: "mcq", q: "القائمة النقطية:", o: ["&lt;ol&gt;", "&lt;ul&gt;", "&lt;dl&gt;", "&lt;list&gt;"], a: 1 },
        { type: "mcq", q: "القائمة المرقمة:", o: ["&lt;ul&gt;", "&lt;ol&gt;", "&lt;dl&gt;", "&lt;li&gt;"], a: 1 },
        { type: "mcq", q: "start=\"5\" في ol:", o: ["يبدأ من 5", "ينتهي عند 5", "يخفي", "لا شيء"], a: 0 },
        { type: "mcq", q: "type=\"A\" يعرض:", o: ["حروف كبيرة", "أرقام", "روماني", "حروف صغيرة"], a: 0 },
        { type: "mcq", q: "المصطلح في dl:", o: ["&lt;dt&gt;", "&lt;dd&gt;", "&lt;li&gt;", "&lt;term&gt;"], a: 0 },
        { type: "code", lang: "html", q: "اكتب ul يحتوي على li", keywords: ["<ul>", "<li>", "</li>", "</ul>"], hint: "<ul><li>عنصر</li></ul>", starter: "<ul><li></li></ul>" },
        { type: "code", lang: "html", q: "اكتب ol يحتوي على li", keywords: ["<ol>", "<li>", "</li>", "</ol>"], hint: "<ol><li>خطوة</li></ol>", starter: "<ol><li></li></ol>" }
      ],
      altQuestions: [
        { type: "mcq", q: "نقط (•) في:", o: ["ul", "ol", "dl", "li"], a: 0 },
        { type: "mcq", q: "أرقام في:", o: ["ol", "ul", "dl", "li"], a: 0 },
        { type: "mcq", q: "dt تعني:", o: ["مصطلح", "تعريف", "عنصر", "بند"], a: 0 },
        { type: "mcq", q: "dd تعني:", o: ["تعريف", "مصطلح", "عنصر", "بند"], a: 0 },
        { type: "mcq", q: "القائمة الداخلية تتحط جوه:", o: ["&lt;li&gt;", "&lt;ul&gt; مباشرة", "&lt;dl&gt;", "خارج القائمة"], a: 0 },
        { type: "code", lang: "html", q: "اكتب li", keywords: ["<li>", "</li>"], hint: "<li>عنصر</li>", starter: "<li></li>" },
        { type: "code", lang: "html", q: "اكتب dl يحتوي على dt و dd", keywords: ["<dl>", "<dt>", "<dd>", "</dl>"], hint: "<dl><dt>مصطلح</dt><dd>تعريف</dd></dl>", starter: "<dl><dt></dt><dd></dd></dl>" }
      ]
    },
    {
      title: "الجداول",
      explanation: `<h3>الجداول</h3>
<pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;th&gt;المشروب&lt;/th&gt;
    &lt;th&gt;السعر&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;قهوة&lt;/td&gt;
    &lt;td&gt;20&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>&lt;table&gt;</code>: بيفتح الجدول.</li>
<li><code>&lt;tr&gt;</code>: صف جديد. فيه صفين هنا: صف العناوين وصف البيانات.</li>
<li><code>&lt;th&gt;المشروب&lt;/th&gt;</code>: خلية عنوان، بتتكتب غامقة وبتوصف العمود.</li>
<li><code>&lt;td&gt;قهوة&lt;/td&gt;</code>: خلية بيانات عادية.</li>
</ul>
<p><strong>النتيجة:</strong> جدول من صفين: الأول فيه "المشروب" و"السعر" بالغامق، والتاني فيه "قهوة" و"20".</p>
<div class="tip">💡 ماتستخدمش الجدول عشان ترتب الصفحة، استخدمه للبيانات بس.</div>`,
      questions: [
        { type: "mcq", q: "الصف:", o: ["&lt;td&gt;", "&lt;tr&gt;", "&lt;th&gt;", "&lt;row&gt;"], a: 1 },
        { type: "mcq", q: "خلية بيانات:", o: ["&lt;td&gt;", "&lt;th&gt;", "&lt;cell&gt;", "&lt;data&gt;"], a: 0 },
        { type: "mcq", q: "خلية رأس:", o: ["&lt;th&gt;", "&lt;td&gt;", "&lt;head&gt;", "&lt;rh&gt;"], a: 0 },
        { type: "mcq", q: "دمج الأعمدة:", o: ["colspan", "rowspan", "merge", "cross"], a: 0 },
        { type: "mcq", q: "عنوان الجدول:", o: ["&lt;caption&gt;", "&lt;title&gt;", "&lt;cap&gt;", "&lt;head&gt;"], a: 0 },
        { type: "code", lang: "html", q: "اكتب table يحتوي على tr و td", keywords: ["<table>", "<tr>", "<td>", "</table>"], hint: "<table><tr><td>خلية</td></tr></table>", starter: "<table><tr><td></td></tr></table>" },
        { type: "code", lang: "html", q: "اكتب th بأي نص", keywords: ["<th>", "</th>"], hint: "<th>عنوان</th>", starter: "<th></th>" }
      ],
      altQuestions: [
        { type: "mcq", q: "tr:", o: ["صف", "رأس", "خلية", "جسم"], a: 0 },
        { type: "mcq", q: "tbody:", o: ["جسم الجدول", "رأس", "ذيل", "عنوان"], a: 0 },
        { type: "mcq", q: "thead:", o: ["رأس الجدول", "جسم", "ذيل", "عنوان"], a: 0 },
        { type: "mcq", q: "tfoot:", o: ["ذيل", "رأس", "جسم", "عنوان"], a: 0 },
        { type: "mcq", q: "دمج الصفوف:", o: ["rowspan", "colspan", "merge", "span"], a: 0 },
        { type: "code", lang: "html", q: "اكتب tr يحتوي على td", keywords: ["<tr>", "<td>"], hint: "<tr><td>خلية</td></tr>", starter: "<tr><td></td></tr>" },
        { type: "code", lang: "html", q: "اكتب table", keywords: ["<table>", "</table>"], hint: "<table></table>", starter: "<table></table>" }
      ]
    },
    {
      title: "النماذج Forms",
      explanation: `<h3>النماذج</h3>
<pre><code>&lt;form action="/save" method="post"&gt;
  &lt;label for="name"&gt;الاسم:&lt;/label&gt;
  &lt;input type="text" id="name" name="name"&gt;
  &lt;button type="submit"&gt;إرسال&lt;/button&gt;
&lt;/form&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>&lt;form&gt;</code>: صندوق بيجمع الحقول اللي المستخدم هيملاها.</li>
<li><code>action="/save"</code>: العنوان اللي البيانات هتتبعت له.</li>
<li><code>method="post"</code>: البيانات بتتبعت في الخلفية، مش في الرابط.</li>
<li><code>&lt;label for="name"&gt;</code>: كتابة "الاسم:"، ولما تدوس عليها الحقل بيتفعّل.</li>
<li><code>&lt;input type="text" name="name"&gt;</code>: مربع كتابة نص. الـ <code>name</code> هو المفتاح اللي السيرفر بيقرا بيه القيمة.</li>
<li><code>&lt;button type="submit"&gt;</code>: زرار بيبعت الفورم.</li>
</ul>
<p><strong>النتيجة:</strong> خانة اسمها "الاسم" وزرار "إرسال"، والضغط عليه بيبعت الاسم للسيرفر.</p>
<div class="note">⚠️ من غير <code>name</code> الحقل ما بيتبعتش. وكلمة السر ما تتبعتش على <code>get</code> أبداً.</div>`,
      questions: [
        { type: "mcq", q: "action تحدد:", o: ["URL الإرسال", "طريقة الإرسال", "اللون", "الحجم"], a: 0 },
        { type: "mcq", q: "method تحدد:", o: ["GET أو POST", "الاسم", "العرض", "الحجم"], a: 0 },
        { type: "mcq", q: "حقل كلمة مرور:", o: ["type=\"password\"", "type=\"secret\"", "type=\"hidden\"", "type=\"text\""], a: 0 },
        { type: "mcq", q: "اختيار واحد فقط:", o: ["type=\"radio\"", "type=\"checkbox\"", "type=\"choice\"", "type=\"select\""], a: 0 },
        { type: "mcq", q: "placeholder:", o: ["نص إرشاهذه رمادي", "قيمة نهائية", "نوع الحقل", "حجم الحقل"], a: 0 },
        { type: "code", lang: "html", q: "اكتب form يحتوي على input type=\"text\"", keywords: ["<form", "<input", "type="], hint: "<form><input type=\"text\"></form>", starter: "<form><input type=\"text\"></form>" },
        { type: "code", lang: "html", q: "اكتب input من نوع password", keywords: ["<input", "password"], hint: "<input type=\"password\">", starter: "<input type=\"password\">" }
      ],
      altQuestions: [
        { type: "mcq", q: "نص طويل متعدد الأسطر:", o: ["&lt;textarea&gt;", "&lt;input type=\"text\"&gt;", "&lt;longtext&gt;", "&lt;textbox&gt;"], a: 0 },
        { type: "mcq", q: "القائمة المنسدلة:", o: ["&lt;select&gt;", "&lt;dropdown&gt;", "&lt;list&gt;", "&lt;choices&gt;"], a: 0 },
        { type: "mcq", q: "زر الإرسال:", o: ["type=\"submit\"", "type=\"send\"", "type=\"button\"", "type=\"ok\""], a: 0 },
        { type: "mcq", q: "label مرتبط بـ:", o: ["for = id", "name = for", "id = id", "link = id"], a: 0 },
        { type: "mcq", q: "required:", o: ["حقل إلزامي", "اختياري", "مخفي", "معطّل"], a: 0 },
        { type: "code", lang: "html", q: "اكتب input type=\"email\"", keywords: ["<input", "email"], hint: "<input type=\"email\">", starter: "<input type=\"email\">" },
        { type: "code", lang: "html", q: "اكتب textarea", keywords: ["<textarea", "</textarea>"], hint: "<textarea></textarea>", starter: "<textarea></textarea>" }
      ]
    },
    {
      title: "الوسوم الدلالية",
      explanation: `<h3>الوسوم الدلالية والتقسيم</h3>
<pre><code>&lt;header&gt;
  &lt;h1&gt;موقعي&lt;/h1&gt;
&lt;/header&gt;
&lt;main&gt;
  &lt;article&gt;
    &lt;h2&gt;عنوان المقال&lt;/h2&gt;
    &lt;p&gt;نص المقال&lt;/p&gt;
  &lt;/article&gt;
&lt;/main&gt;
&lt;footer&gt;جميع الحقوق محفوظة&lt;/footer&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>&lt;header&gt;</code>: الجزء العلوي، فيه اسم الموقع.</li>
<li><code>&lt;main&gt;</code>: المحتوى الأساسي للصفحة، ومرة واحدة بس.</li>
<li><code>&lt;article&gt;</code>: مقال مستقل بذاته، ممكن يتنقل لأي مكان.</li>
<li><code>&lt;footer&gt;</code>: الجزء السفلي، فيه حقوق الملكية.</li>
</ul>
<p><strong>النتيجة:</strong> الشكل نفسه ما بيتغيرش، لكن المتصفح ومحركات البحث بيفهموا إن الجزء ده مقال والجزء ده رأس الصفحة.</p>
<div class="tip">💡 استخدم <code>div</code> لو مفيش وسم دلالي مناسب، زي غلاف لتنسيق.</div>`,
      questions: [
        { type: "mcq", q: "رأس الصفحة:", o: ["&lt;header&gt;", "&lt;head&gt;", "&lt;top&gt;", "&lt;heading&gt;"], a: 0 },
        { type: "mcq", q: "قائمة التنقل:", o: ["&lt;nav&gt;", "&lt;menu&gt;", "&lt;navbar&gt;", "&lt;link&gt;"], a: 0 },
        { type: "mcq", q: "المحتوى الرئيسي (واحد فقط):", o: ["&lt;main&gt;", "&lt;content&gt;", "&lt;body&gt;", "&lt;center&gt;"], a: 0 },
        { type: "mcq", q: "مقال مستقل بذاته:", o: ["&lt;article&gt;", "&lt;post&gt;", "&lt;blog&gt;", "&lt;news&gt;"], a: 0 },
        { type: "mcq", q: "تعليق الصورة:", o: ["&lt;figcaption&gt;", "&lt;caption&gt;", "&lt;desc&gt;", "&lt;label&gt;"], a: 0 },
        { type: "code", lang: "html", q: "اكتب header بأي محتوى", keywords: ["<header>", "</header>"], hint: "<header>رأس</header>", starter: "<header></header>" },
        { type: "code", lang: "html", q: "اكتب main بأي محتوى", keywords: ["<main>", "</main>"], hint: "<main>محتوى</main>", starter: "<main></main>" }
      ],
      altQuestions: [
        { type: "mcq", q: "قسم مواضيعي:", o: ["&lt;section&gt;", "&lt;div&gt;", "&lt;part&gt;", "&lt;area&gt;"], a: 0 },
        { type: "mcq", q: "محتوى جانبي:", o: ["&lt;aside&gt;", "&lt;side&gt;", "&lt;extra&gt;", "&lt;sidebar&gt;"], a: 0 },
        { type: "mcq", q: "تذييل:", o: ["&lt;footer&gt;", "&lt;bottom&gt;", "&lt;end&gt;", "&lt;tail&gt;"], a: 0 },
        { type: "mcq", q: "section لازم فيه:", o: ["عنوان h2-h6", "صورة", "رابط", "زر"], a: 0 },
        { type: "mcq", q: "كم main في الصفحة؟", o: ["واحد", "اثنان", "ثلاثة", "غير محدود"], a: 0 },
        { type: "code", lang: "html", q: "اكتب nav بأي محتوى", keywords: ["<nav>", "</nav>"], hint: "<nav>روابط</nav>", starter: "<nav></nav>" },
        { type: "code", lang: "html", q: "اكتب footer بأي محتوى", keywords: ["<footer>", "</footer>"], hint: "<footer>تذييل</footer>", starter: "<footer></footer>" }
      ]
    },
    {
      title: "الوسائط (فيديو، صوت، iframe)",
      explanation: `<h3>الفيديو والصوت</h3>
<pre><code>&lt;video controls width="400"&gt;
  &lt;source src="clip.mp4" type="video/mp4"&gt;
&lt;/video&gt;
&lt;audio controls src="song.mp3"&gt;&lt;/audio&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>&lt;video controls&gt;</code>: بيعرض مشغل فيديو فيه أزرار تشغيل وصوت.</li>
<li><code>width="400"</code>: عرض المشغل 400 بكسل.</li>
<li><code>&lt;source src="clip.mp4"&gt;</code>: ملف الفيديو اللي هيتشغّل.</li>
<li><code>&lt;audio controls src="song.mp3"&gt;</code>: مشغل صوت بنفس الأزرار.</li>
</ul>
<p><strong>النتيجة:</strong> مشغل فيديو بعرض 400 بكسل، ومشغل صوت تحته.</p>
<div class="note">⚠️ من غير <code>controls</code> المستخدم ما يقدرش يشغّل أو يوقف.</div>`,
      questions: [
        { type: "mcq", q: "وسم الفيديو:", o: ["&lt;video&gt;", "&lt;movie&gt;", "&lt;media&gt;", "&lt;film&gt;"], a: 0 },
        { type: "mcq", q: "وسم الصوت:", o: ["&lt;audio&gt;", "&lt;sound&gt;", "&lt;music&gt;", "&lt;voice&gt;"], a: 0 },
        { type: "mcq", q: "تضمين صفحة خارجية:", o: ["&lt;iframe&gt;", "&lt;frame&gt;", "&lt;embed&gt;", "&lt;include&gt;"], a: 0 },
        { type: "mcq", q: "controls:", o: ["أزرار التحكم", "حجم", "نوع", "لون"], a: 0 },
        { type: "mcq", q: "autoplay يحتاج معه:", o: ["muted", "loop", "controls", "poster"], a: 0 },
        { type: "code", lang: "html", q: "اكتب video يحتوي على controls", keywords: ["<video", "controls", "</video>"], hint: "<video controls></video>", starter: "<video controls></video>" },
        { type: "code", lang: "html", q: "اكتب audio يحتوي على controls", keywords: ["<audio", "controls", "</audio>"], hint: "<audio controls></audio>", starter: "<audio controls></audio>" }
      ],
      altQuestions: [
        { type: "mcq", q: "poster:", o: ["صورة غلاف", "اسم", "نوع", "حجم"], a: 0 },
        { type: "mcq", q: "loop:", o: ["تكرار", "إيقاف", "حذف", "تصغير"], a: 0 },
        { type: "mcq", q: "muted:", o: ["كتم الصوت", "تشغيل", "تكرار", "إخفاء"], a: 0 },
        { type: "mcq", q: "source:", o: ["مصدر ونوع", "عنوان", "حجم", "غلاف"], a: 0 },
        { type: "mcq", q: "iframe لـ:", o: ["تضمين", "صوت", "صور", "فيديو فقط"], a: 0 },
        { type: "code", lang: "html", q: "اكتب iframe يحتوي على src", keywords: ["<iframe", "src="], hint: "<iframe src=\"#\"></iframe>", starter: "<iframe src=\"#\"></iframe>" },
        { type: "code", lang: "html", q: "اكتب video", keywords: ["<video", "</video>"], hint: "<video></video>", starter: "<video></video>" }
      ]
    },
    {
      title: "قسم head والـ Meta",
      explanation: `<h3>قسم head</h3>
<pre><code>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;meta name="description" content="وصف قصير للصفحة"&gt;
  &lt;title&gt;اسم الصفحة&lt;/title&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
  &lt;script src="app.js" defer&gt;&lt;/script&gt;
&lt;/head&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>meta charset</code>: بيخلي الحروف العربية تظهر صح.</li>
<li><code>meta viewport</code>: بيخلي الصفحة تتعرض على حجم شاشة الموبايل بدل ما تبقى مصغّرة.</li>
<li><code>meta description</code>: الوصف اللي بيظهر تحت العنوان في نتايج البحث.</li>
<li><code>title</code>: اسم التبويب.</li>
<li><code>link rel="stylesheet"</code>: بيربط ملف التنسيق style.css.</li>
<li><code>script defer</code>: بيربط ملف الكود app.js، ويتنفذ بعد ما الصفحة تتحمّل.</li>
</ul>
<p><strong>النتيجة:</strong> الصفحة بتتعرض صح على الموبايل، ونتايج البحث بتعرض الوصف، والتنسيق والكود بيتطبقوا.</p>
<div class="note">⚠️ من غير <code>title</code> الصفحة بتظهر بدون اسم في التبويب ونتايج البحث.</div>`,
      questions: [
        { type: "mcq", q: "title يوضع داخل:", o: ["head", "body", "footer", "main"], a: 0 },
        { type: "mcq", q: "viewport يخص:", o: ["التجاوب مع الموبايل", "لون الصفحة", "الصور", "الفيديو"], a: 0 },
        { type: "mcq", q: "charset=\"UTF-8\" لـ:", o: ["ترميز الأحرف", "الألوان", "الخطوط", "الصور"], a: 0 },
        { type: "mcq", q: "description تظهر في:", o: ["نتائج جوجل", "العنوان", "التذييل", "القائمة"], a: 0 },
        { type: "mcq", q: "script defer:", o: ["تنفيذ بعد HTML", "تنفيذ فوري", "حذف", "تجميد"], a: 0 },
        { type: "code", lang: "html", q: "اكتب meta charset", keywords: ["<meta", "charset"], hint: "<meta charset=\"UTF-8\">", starter: "<meta charset=\"UTF-8\">" },
        { type: "code", lang: "html", q: "اكتب title بأي نص", keywords: ["<title>", "</title>"], hint: "<title>عنوان</title>", starter: "<title></title>" }
      ],
      altQuestions: [
        { type: "mcq", q: "icon:", o: ["أيقونة التبويب", "رابط", "نص", "صور"], a: 0 },
        { type: "mcq", q: "author:", o: ["اسم المؤلف", "العنوان", "الوصف", "اللغة"], a: 0 },
        { type: "mcq", q: "viewport الأساسي:", o: ["width=device-width, initial-scale=1", "width=100%", "scale=1", "auto"], a: 0 },
        { type: "mcq", q: "og:title:", o: ["Open Graph", "HTML5", "CSS", "JS"], a: 0 },
        { type: "mcq", q: "stylesheet:", o: ["ربط CSS", "ربط JS", "ربط صورة", "ربط خط"], a: 0 },
        { type: "code", lang: "html", q: "اكتب meta viewport", keywords: ["<meta", "viewport"], hint: "<meta name=\"viewport\" content=\"width=device-width\">", starter: "<meta name=\"viewport\" content=\"width=device-width\">" },
        { type: "code", lang: "html", q: "اكتب link rel=\"stylesheet\"", keywords: ["<link", "stylesheet"], hint: "<link rel=\"stylesheet\" href=\"a.css\">", starter: "<link rel=\"stylesheet\" href=\"\">" }
      ]
    },
    {
      title: "HTML5 APIs والوسوم المتقدمة",
      explanation: `<h3>وسوم HTML5 المتقدمة</h3>
<pre><code>&lt;details&gt;
  &lt;summary&gt;اضغط عشان تعرف أكتر&lt;/summary&gt;
  &lt;p&gt;المحتوى المخفي.&lt;/p&gt;
&lt;/details&gt;
&lt;progress value="70" max="100"&gt;70%&lt;/progress&gt;</code></pre>
<p><strong>الكود ده بيعمل إيه، سطر بسطر:</strong></p>
<ul>
<li><code>&lt;details&gt;</code>: صندوق بيخفي المحتوى جواه.</li>
<li><code>&lt;summary&gt;</code>: النص اللي تدوس عليه عشان الصندوق يتفتح.</li>
<li><code>&lt;p&gt;المحتوى المخفي&lt;/p&gt;</code>: الفقرة اللي بتظهر بعد الضغط بس.</li>
<li><code>&lt;progress value="70" max="100"&gt;</code>: شريط تقدم بيوصل لـ 70 من 100، يعني 70%.</li>
</ul>
<p><strong>النتيجة:</strong> نص قابل للضغط، وبعد الضغط يظهر المحتوى. وشريط تقدم ممتلئ 70%.</p>
<div class="note">⚠️ <code>summary</code> لازم يكون أول عنصر جوه <code>details</code>.</div>`,
      questions: [
        { type: "mcq", q: "canvas يُدار بـ:", o: ["JavaScript", "CSS", "HTML فقط", "SVG"], a: 0 },
        { type: "mcq", q: "SVG رسوميات:", o: ["متجهية (تتكبر بلا فقدان)", "نقطية", "فيديو", "صوت"], a: 0 },
        { type: "mcq", q: "&lt;details&gt; يفتح/يغلق:", o: ["بدون JS", "بـ CSS", "لا يفتح", "بـ JS فقط"], a: 0 },
        { type: "mcq", q: "summary يوضع داخل:", o: ["details", "canvas", "svg", "dialog"], a: 0 },
        { type: "mcq", q: "data-* لـ:", o: ["بيانات مخصصة", "تنسيق", "حدث", "لا شيء"], a: 0 },
        { type: "code", lang: "html", q: "اكتب canvas يحتوي على id", keywords: ["<canvas", "id=", "</canvas>"], hint: "<canvas id=\"c\"></canvas>", starter: "<canvas id=\"c\"></canvas>" },
        { type: "code", lang: "html", q: "اكتب details يحتوي على summary", keywords: ["<details>", "<summary>", "</details>"], hint: "<details><summary>عنوان</summary>محتوى</details>", starter: "<details><summary></summary></details>" }
      ],
      altQuestions: [
        { type: "mcq", q: "progress:", o: ["شريط تقدم", "زر", "صورة", "نموذج"], a: 0 },
        { type: "mcq", q: "meter:", o: ["مقياس", "تقدم", "صورة", "فيديو"], a: 0 },
        { type: "mcq", q: "dialog:", o: ["نافذة منبثقة", "زر", "صورة", "نموذج"], a: 0 },
        { type: "mcq", q: "SVG يتكبر:", o: ["بلا فقدان جودة", "بفقدان", "لا يتكبر", "حسب المتصفح"], a: 0 },
        { type: "mcq", q: "canvas للألعاب:", o: ["نعم", "لا", "فقط SVG", "لا يمكن"], a: 0 },
        { type: "code", lang: "html", q: "اكتب svg", keywords: ["<svg", "</svg>"], hint: "<svg></svg>", starter: "<svg></svg>" },
        { type: "code", lang: "html", q: "اكتب progress", keywords: ["<progress", "</progress>"], hint: "<progress value=\"50\" max=\"100\"></progress>", starter: "<progress value=\"0\" max=\"100\"></progress>" }
      ]
    }
  ]
};

COURSES.css = {
  id: "css", name: "CSS", desc: "تنسيق وتصميم", icon: "🌷", badge: "badge-css",
  levels: [
    {
      title: "مقدمة وأساسيات CSS",
      explanation: `<h3>أول قاعدة CSS</h3><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">h1 {</code></td><td>المحدد: يختار كل عنوان h1 في الصفحة.</td></tr><tr><td><code dir="ltr">color: #5b7c99;</code></td><td>يلوّن الكتابة بالأزرق الرمادي. الرقم بعد # هو اللون.</td></tr><tr><td><code dir="ltr">font-size: 2rem;</code></td><td>يكبّر الخط لضعف حجم الخط الأساسي.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل مجموعة التنسيقات دي.</td></tr></table><p><strong>النتيجة:</strong> كل عناوين h1 بتظهر بلون أزرق رمادي وحجم كبير.</p><h4>المحددات (Selectors)</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">h1 { }</code></td><td>كل عنوان h1.</td></tr><tr><td><code dir="ltr">.box { }</code></td><td>كل عنصر فيه class="box".</td></tr><tr><td><code dir="ltr">#main { }</code></td><td>العنصر اللي id بتاعه main (مرة واحدة بس).</td></tr><tr><td><code dir="ltr">div p { }</code></td><td>أي فقرة جوه div حتى لو بعيدة.</td></tr><tr><td><code dir="ltr">div &gt; p { }</code></td><td>الفقرة اللي ابن مباشر لـ div بس.</td></tr></table><div class="note">⚠️ النقطة قبل الاسم معناها class، والعلامة # معناها id.</div>`,
      questions: [
        { type: "mcq", q: "CSS اختصار:", o: ["Cascading Style Sheets", "Computer Style Sheets", "Creative System", "Color Sheets"], a: 0 },
        { type: "mcq", q: "اختيار الصنف:", o: [".class", "#class", "class", "*class"], a: 0 },
        { type: "mcq", q: "اختيار المعرف:", o: ["#id", ".id", "id", "*id"], a: 0 },
        { type: "mcq", q: "الأولوية الأعلى:", o: ["Inline", "ID", "Class", "Element"], a: 0 },
        { type: "mcq", q: "الابن المباشر:", o: [">", " ", "+", "~"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير لون h1", keywords: ["h1", "color:"], hint: "h1 { color: red; }", starter: "h1 { color: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير حجم h1", keywords: ["h1", "font-size:"], hint: "h1 { font-size: 24px; }", starter: "h1 { font-size: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "CSS تنسق:", o: ["الشكل", "المحتوى", "الهيكل", "العنوان"], a: 0 },
        { type: "mcq", q: "ربط CSS خارجي:", o: ["&lt;link rel=\"stylesheet\"&gt;", "&lt;style&gt;", "&lt;script&gt;", "&lt;css&gt;"], a: 0 },
        { type: "mcq", q: "اختيار الكل:", o: ["*", "all", "every", "any"], a: 0 },
        { type: "mcq", q: "Inline style:", o: ["داخل وسم HTML", "خارجي", "head", "لا يوجد"], a: 0 },
        { type: "mcq", q: "التعليق في CSS:", o: ["/* */", "//", "#", "&lt;!-- --&gt;"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير خلفية body", keywords: ["body", "background"], hint: "body { background: #fff; }", starter: "body { background: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير لون p", keywords: ["p", "color:"], hint: "p { color: blue; }", starter: "p { color: ; }" }
      ]
    },
    {
      title: "الألوان والخلفيات",
      explanation: `<h4>ألوان الفقرة</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">p {</code></td><td>يختار كل الفقرات.</td></tr><tr><td><code dir="ltr">color: #333333;</code></td><td>لون الكتابة رمادي غامق، مريح للقراءة الطويلة.</td></tr><tr><td><code dir="ltr">background-color: #f5f3ef;</code></td><td>لون خلفية الفقرة بيج فاتح.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل التنسيق.</td></tr></table><p><strong>النتيجة:</strong> كل فقرة كتابتها رمادي غامق على خلفية بيج.</p><h4>أشكال كتابة اللون</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">color: red;</code></td><td>اسم لون جاهز.</td></tr><tr><td><code dir="ltr">color: rgb(51, 51, 51);</code></td><td>أحمر، أخضر، أزرق بالأرقام (0 لـ 255).</td></tr><tr><td><code dir="ltr">color: #333;</code></td><td>الترميز الست عشري المختصر.</td></tr><tr><td><code dir="ltr">color: rgba(0, 0, 0, 0.5);</code></td><td>أسود بشفافية 50%. الرقم الأخير هو الشفافية، من 0 لـ 1.</td></tr></table><h4>صورة كخلفية</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">.hero {</code></td><td>يختار العنصر اللي class بتاعه hero.</td></tr><tr><td><code dir="ltr">background-image: url("bg.jpg");</code></td><td>يحط الصورة bg.jpg كخلفية للعنصر.</td></tr><tr><td><code dir="ltr">background-size: cover;</code></td><td>يكبّر الصورة لحد ما تغطي العنصر كله، ويقص الزيادة.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل التنسيق.</td></tr></table>`,
      questions: [
        { type: "mcq", q: "لون النص:", o: ["color", "text-color", "fg", "fill"], a: 0 },
        { type: "mcq", q: "لون الخلفية:", o: ["background-color", "bgcolor", "fill", "bg"], a: 0 },
        { type: "mcq", q: "شفافية rgba:", o: ["القيمة الرابعة", "الأولى", "كلها", "لا"], a: 0 },
        { type: "mcq", q: "cover تعني:", o: ["يغطي المساحة", "يصغر", "يكرر", "يخفي"], a: 0 },
        { type: "mcq", q: "linear-gradient:", o: ["تدرج خطي", "دائري", "لون", "نص"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي body لون خلفية", keywords: ["body", "background"], hint: "body { background-color: #eee; }", starter: "body { background: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 لون", keywords: ["h1", "color:"], hint: "h1 { color: #333; }", starter: "h1 { color: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "hsl تعني:", o: ["Hue Sat Light", "High Style", "Hidden", "لا"], a: 0 },
        { type: "mcq", q: "contain تعني:", o: ["يحتوي كاملاً", "يغطي", "يقتطع", "يخفي"], a: 0 },
        { type: "mcq", q: "no-repeat:", o: ["مرة واحدة", "يكرر", "يكرر أفقي", "يكرر عمودي"], a: 0 },
        { type: "mcq", q: "background-attachment fixed:", o: ["ثابت عند التمرير", "يتحرك", "يختفي", "يكبر"], a: 0 },
        { type: "mcq", q: "radial-gradient:", o: ["دائري", "خطي", "نص", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير لون p", keywords: ["p", "color:"], hint: "p { color: #555; }", starter: "p { color: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div خلفية", keywords: ["div", "background"], hint: "div { background: #f5f5f5; }", starter: "div { background: ; }" }
      ]
    },
    {
      title: "الخطوط والطباعة",
      explanation: `<h4>الخطوط والطباعة</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">body {</code></td><td>يختار الصفحة كلها.</td></tr><tr><td><code dir="ltr">font-family: "Cairo", Arial, sans-serif;</code></td><td>يختار خط Cairo، ولو مش موجود يجرب Arial، وبعدين أي خط عادي.</td></tr><tr><td><code dir="ltr">line-height: 1.7;</code></td><td>المسافة بين السطور 1.7 من حجم الخط، مريحة للعربي.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل التنسيق.</td></tr></table><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">h1 {</code></td><td>يختار كل عنوان h1.</td></tr><tr><td><code dir="ltr">font-size: 2rem;</code></td><td>حجم العنوان ضعف حجم الخط الأساسي.</td></tr><tr><td><code dir="ltr">font-weight: 700;</code></td><td>سماكة الخط غامقة.</td></tr><tr><td><code dir="ltr">text-align: center;</code></td><td>يخلي النص في نص السطر.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل التنسيق.</td></tr></table>`,
      questions: [
        { type: "mcq", q: "نوع الخط:", o: ["font-family", "font-type", "type", "family"], a: 0 },
        { type: "mcq", q: "حجم الخط:", o: ["font-size", "text-size", "size", "text"], a: 0 },
        { type: "mcq", q: "سماكة الخط:", o: ["font-weight", "weight", "bold", "font"], a: 0 },
        { type: "mcq", q: "ارتفاع السطر:", o: ["line-height", "height", "row-height", "text"], a: 0 },
        { type: "mcq", q: "rem مرتبط بـ:", o: ["حجم الجذر", "الأب", "الشاشة", "النص"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي body نوع خط", keywords: ["body", "font-family"], hint: "body { font-family: Arial; }", starter: "body { font-family: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 حجم", keywords: ["h1", "font-size:"], hint: "h1 { font-size: 32px; }", starter: "h1 { font-size: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "letter-spacing:", o: ["مسافة حروف", "كلمات", "أسطر", "نص"], a: 0 },
        { type: "mcq", q: "text-align:", o: ["محاذاة", "لون", "حجم", "حدود"], a: 0 },
        { type: "mcq", q: "underline:", o: ["تحته خط", "عريض", "مائل", "لون"], a: 0 },
        { type: "mcq", q: "uppercase:", o: ["حروف كبيرة", "صغيرة", "عنوان", "لا"], a: 0 },
        { type: "mcq", q: "em:", o: ["حجم الأب", "الجذر", "الشاشة", "مطلق"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي p محاذاة وسط", keywords: ["p", "text-align:"], hint: "p { text-align: center; }", starter: "p { text-align: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h2 font-weight", keywords: ["h2", "font-weight:"], hint: "h2 { font-weight: 800; }", starter: "h2 { font-weight: ; }" }
      ]
    },
    {
      title: "Box Model",
      explanation: `<h4>نموذج الصندوق Box Model</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">.card {</code></td><td>يختار الكارت.</td></tr><tr><td><code dir="ltr">width: 300px;</code></td><td>عرض الكارت 300 بكسل.</td></tr><tr><td><code dir="ltr">padding: 20px;</code></td><td>مسافة بين الكلام وحدود الكارت من جوه، 20 بكسل.</td></tr><tr><td><code dir="ltr">margin: 16px auto;</code></td><td>مسافة برّه الكارت: 16 فوق وتحت، و auto على الجنبين بيوسّطه.</td></tr><tr><td><code dir="ltr">border: 2px solid #ccc;</code></td><td>حدود رمادي فاتح سمكها 2 بكسل.</td></tr><tr><td><code dir="ltr">border-radius: 12px;</code></td><td>يدوّر الزوايا.</td></tr><tr><td><code dir="ltr">box-sizing: border-box;</code></td><td>العرض 300 بيشمل الحشو والحدود، فالكارت مش بيكبر عن المتوقع.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل التنسيق.</td></tr></table>`,
      questions: [
        { type: "mcq", q: "الحشو الداخلي:", o: ["padding", "margin", "border", "gap"], a: 0 },
        { type: "mcq", q: "الهامش الخارجي:", o: ["margin", "padding", "border", "gap"], a: 0 },
        { type: "mcq", q: "الحدود:", o: ["border", "line", "edge", "stroke"], a: 0 },
        { type: "mcq", q: "border-box:", o: ["يشمل padding+border", "لا يشمل", "يحذف", "لا"], a: 0 },
        { type: "mcq", q: "الافتراضي:", o: ["content-box", "border-box", "margin-box", "auto"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div padding", keywords: ["div", "padding:"], hint: "div { padding: 20px; }", starter: "div { padding: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي p margin", keywords: ["p", "margin:"], hint: "p { margin: 10px; }", starter: "p { margin: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "عدد طبقات Box:", o: ["4", "3", "2", "1"], a: 0 },
        { type: "mcq", q: "dashed:", o: ["متقطع", "منقط", "مزدوج", "صلب"], a: 0 },
        { type: "mcq", q: "dotted:", o: ["منقط", "متقطع", "صلب", "مزدوج"], a: 0 },
        { type: "mcq", q: "double:", o: ["مزدوج", "صلب", "متقطع", "منقط"], a: 0 },
        { type: "mcq", q: "border-radius: 50%:", o: ["دائرة (لو مربع)", "مربع", "مثلث", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 margin", keywords: ["h1", "margin:"], hint: "h1 { margin: 16px; }", starter: "h1 { margin: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div border", keywords: ["div", "border:"], hint: "div { border: 1px solid #000; }", starter: "div { border: ; }" }
      ]
    },
    {
      title: "display و overflow",
      explanation: `<h4>display و overflow و max-width</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">.badge { display: inline; }</code></td><td>يخلي الـ badge يتكتب جنب النص في نفس السطر.</td></tr><tr><td><code dir="ltr">.popup { display: none; }</code></td><td>يخفي الـ popup تماماً، ومايحجزش مساحة.</td></tr><tr><td><code dir="ltr">.box { overflow: hidden; }</code></td><td>لو المحتوى زاد عن الصندوق، الزيادة بتتقص.</td></tr><tr><td><code dir="ltr">img { max-width: 100%; }</code></td><td>الصورة مش هتعدي عرض الصندوق أو الشاشة.</td></tr><tr><td><code dir="ltr">height: auto;</code></td><td>الارتفاع بيتحسب تلقائياً عشان الصورة متتشوهش.</td></tr></table><div class="note">💡 visibility: hidden بيخفي العنصر بس بيفضل ياخد مساحته.</div>`,
      questions: [
        { type: "mcq", q: "block:", o: ["عرض كامل", "بحجم المحتوى", "inline", "لا"], a: 0 },
        { type: "mcq", q: "inline:", o: ["بحجم المحتوى", "عرض كامل", "block", "لا"], a: 0 },
        { type: "mcq", q: "none:", o: ["يخفي تماماً", "يخفي شكلاً", "يعرض", "لا"], a: 0 },
        { type: "mcq", q: "overflow hidden:", o: ["يقطع الزائد", "يعرض", "شريط تمرير", "لا"], a: 0 },
        { type: "mcq", q: "max-width:", o: ["أقصى عرض", "أقصى ارتفاع", "أدنى", "عرض"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تخفي div تماماً", keywords: ["div", "display:", "none"], hint: "div { display: none; }", starter: "div { display: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي p overflow hidden", keywords: ["p", "overflow:", "hidden"], hint: "p { overflow: hidden; }", starter: "p { overflow: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "inline-block:", o: ["inline يقبل أبعاد", "block", "inline", "لا"], a: 0 },
        { type: "mcq", q: "flex:", o: ["حاوية مرنة", "شبكة", "نص", "صورة"], a: 0 },
        { type: "mcq", q: "grid:", o: ["شبكة", "مرن", "نص", "صورة"], a: 0 },
        { type: "mcq", q: "overflow scroll:", o: ["شريط تمرير دايماً", "يقطع", "يعرض", "لا"], a: 0 },
        { type: "mcq", q: "aspect-ratio:", o: ["نسبة العرض للارتفاع", "الحجم", "اللون", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 display block", keywords: ["h1", "display:", "block"], hint: "h1 { display: block; }", starter: "h1 { display: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div height", keywords: ["div", "height:"], hint: "div { height: 100px; }", starter: "div { height: ; }" }
      ]
    },
    {
      title: "position و z-index",
      explanation: `<h4>التموضع Position</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">.card { position: relative; }</code></td><td>الكارت يبقى مرجع للعناصر اللي جواه، من غير ما يتحرك.</td></tr><tr><td><code dir="ltr">.badge { position: absolute; }</code></td><td>الـ badge يتشال من مكانه الطبيعي.</td></tr><tr><td><code dir="ltr">top: 8px; right: 8px;</code></td><td>يتحط على بعد 8 بكسل من فوق ومن اليمين، جوه الكارت.</td></tr><tr><td><code dir="ltr">header { position: sticky; top: 0; }</code></td><td>الهيدر يفضل فوق وأنت بتنزل بالسكرول.</td></tr></table><div class="note">⚠️ z-index بيشتغل بس مع العناصر اللي ليها position مش static.</div>`,
      questions: [
        { type: "mcq", q: "الافتراضي:", o: ["static", "relative", "absolute", "fixed"], a: 0 },
        { type: "mcq", q: "نسبة للأب:", o: ["absolute", "static", "fixed", "relative"], a: 0 },
        { type: "mcq", q: "ثابت بالتمرير:", o: ["fixed", "absolute", "static", "relative"], a: 0 },
        { type: "mcq", q: "يلتصق عند التمرير:", o: ["sticky", "fixed", "absolute", "static"], a: 0 },
        { type: "mcq", q: "z-index:", o: ["ترتيب التراكب", "شفافية", "حجم", "لون"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تجعل div position absolute", keywords: ["div", "position:", "absolute"], hint: "div { position: absolute; }", starter: "div { position: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تجعل h1 position sticky", keywords: ["h1", "position:", "sticky"], hint: "h1 { position: sticky; }", starter: "h1 { position: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "absolute يحتاج:", o: ["أب relative", "لا", "أب static", "لا شيء"], a: 0 },
        { type: "mcq", q: "sticky يحتاج:", o: ["top أو bottom", "فقط top", "فقط bottom", "لا"], a: 0 },
        { type: "mcq", q: "z-index يعمل مع:", o: ["position غير static", "دائماً", "لا", "فقط fixed"], a: 0 },
        { type: "mcq", q: "relative:", o: ["نسبة للأصل", "للأب", "للشاشة", "لا"], a: 0 },
        { type: "mcq", q: "fixed:", o: ["ثابت بالشاشة", "ثابت بالأب", "يتحرك", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تجعل p position relative", keywords: ["p", "position:", "relative"], hint: "p { position: relative; }", starter: "p { position: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div z-index", keywords: ["div", "z-index:"], hint: "div { z-index: 10; }", starter: "div { z-index: ; }" }
      ]
    },
    {
      title: "Flexbox",
      explanation: `<h4>Flexbox</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">.nav {</code></td><td>يختار شريط التنقل.</td></tr><tr><td><code dir="ltr">display: flex;</code></td><td>العناصر جواه بتترتب جنب بعض في صف واحد.</td></tr><tr><td><code dir="ltr">justify-content: space-between;</code></td><td>أول عنصر على أقصى اليمين وآخر عنصر على أقصى الشمال.</td></tr><tr><td><code dir="ltr">align-items: center;</code></td><td>العناصر متوسطة على المحور الرأسي.</td></tr><tr><td><code dir="ltr">gap: 12px;</code></td><td>مسافة 12 بكسل بين كل عنصرين.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل التنسيق.</td></tr></table><div class="note">💡 flex-direction: column بيخلي العناصر تترتب فوق بعض.</div>`,
      questions: [
        { type: "mcq", q: "flexbox:", o: ["display: flex", "display: block", "position: flex", "لا"], a: 0 },
        { type: "mcq", q: "flex-direction:", o: ["اتجاه المحور", "محاذاة", "حجم", "لون"], a: 0 },
        { type: "mcq", q: "justify-content:", o: ["المحور الرئيسي", "العرضي", "حجم", "لون"], a: 0 },
        { type: "mcq", q: "align-items:", o: ["المحور العرضي", "الرئيسي", "حجم", "لون"], a: 0 },
        { type: "mcq", q: "space-between:", o: ["مسافة بين العناصر", "حول", "تساوي", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div display flex", keywords: ["div", "display:", "flex"], hint: "div { display: flex; }", starter: "div { display: ; }" },
        { type: "code", lang: "css", q: "اكتب justify-content center", keywords: ["justify-content:", "center"], hint: ".c { justify-content: center; }", starter: ".c { justify-content: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "row:", o: ["أفقي", "عمودي", "كلاهما", "لا"], a: 0 },
        { type: "mcq", q: "column:", o: ["عمودي", "أفقي", "كلاهما", "لا"], a: 0 },
        { type: "mcq", q: "gap:", o: ["مسافة بين العناصر", "حجم", "لون", "لا"], a: 0 },
        { type: "mcq", q: "flex: 1:", o: ["يتمدد", "ينكمش", "ثابت", "لا"], a: 0 },
        { type: "mcq", q: "flex-wrap:", o: ["يلتف", "ثابت", "ينكمش", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب flex-direction column", keywords: ["flex-direction:", "column"], hint: ".b { flex-direction: column; }", starter: ".b { flex-direction: ; }" },
        { type: "code", lang: "css", q: "اكتب align-items center", keywords: ["align-items:", "center"], hint: "div { align-items: center; }", starter: "div { align-items: ; }" }
      ]
    },
    {
      title: "Grid",
      explanation: `<h4>Grid</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">.gallery {</code></td><td>يختار شبكة الصور.</td></tr><tr><td><code dir="ltr">display: grid;</code></td><td>يحوّل العنصر لشبكة صفوف وأعمدة.</td></tr><tr><td><code dir="ltr">grid-template-columns: repeat(3, 1fr);</code></td><td>3 أعمدة متساوية. 1fr يعني جزء من المساحة.</td></tr><tr><td><code dir="ltr">gap: 16px;</code></td><td>مسافة 16 بكسل بين الصفوف والأعمدة.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل التنسيق.</td></tr></table><div class="note">💡 repeat(auto-fit, minmax(200px, 1fr)) بيخلي عدد الأعمدة يتغير لوحده حسب الشاشة.</div>`,
      questions: [
        { type: "mcq", q: "Grid:", o: ["display: grid", "display: flex", "position: grid", "لا"], a: 0 },
        { type: "mcq", q: "أعمدة:", o: ["grid-template-columns", "grid-columns", "columns", "cols"], a: 0 },
        { type: "mcq", q: "صفوف:", o: ["grid-template-rows", "grid-rows", "rows", "row"], a: 0 },
        { type: "mcq", q: "1fr:", o: ["جزء مرن", "ثابت", "مئوي", "لا"], a: 0 },
        { type: "mcq", q: "repeat:", o: ["تكرار", "حجم", "لون", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div display grid", keywords: ["div", "display:", "grid"], hint: "div { display: grid; }", starter: "div { display: ; }" },
        { type: "code", lang: "css", q: "اكتب grid-template-columns", keywords: ["grid-template-columns"], hint: ".c { grid-template-columns: 1fr 1fr; }", starter: ".c { grid-template-columns: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "minmax:", o: ["حد أدنى وأقصى", "أدنى", "أقصى", "لا"], a: 0 },
        { type: "mcq", q: "auto-fit:", o: ["ملء تلقائي", "ثابت", "لا", "عشوائي"], a: 0 },
        { type: "mcq", q: "grid-column:", o: ["موضع العمود", "صف", "لون", "حجم"], a: 0 },
        { type: "mcq", q: "grid-row:", o: ["موضع الصف", "عمود", "لون", "حجم"], a: 0 },
        { type: "mcq", q: "gap:", o: ["مسافة", "حجم", "لون", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب grid-template-rows", keywords: ["grid-template-rows"], hint: ".g { grid-template-rows: 1fr 1fr; }", starter: ".g { grid-template-rows: ; }" },
        { type: "code", lang: "css", q: "اكتب gap", keywords: ["gap:"], hint: ".b { gap: 20px; }", starter: ".b { gap: ; }" }
      ]
    },
    {
      title: "الانتقالات والتحولات والحركات",
      explanation: `<h4>الانتقالات والحركة</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">button {</code></td><td>يختار الأزرار.</td></tr><tr><td><code dir="ltr">background: #5b7c99;</code></td><td>لون الزرار الأساسي أزرق رمادي.</td></tr><tr><td><code dir="ltr">transition: background 0.3s ease;</code></td><td>لما اللون يتغير، يتغير تدريجياً في 0.3 ثانية بدل ما يقفز.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل التنسيق.</td></tr><tr><td><code dir="ltr">button:hover {</code></td><td>الحالة لما المؤشر يمر فوق الزرار.</td></tr><tr><td><code dir="ltr">background: #3d5a73;</code></td><td>في الحالة دي اللون بيبقى أغمق.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل التنسيق.</td></tr></table><div class="note">⚠️ احترم إعداد تقليل الحركة في الجهاز، والحركات الكتير ممكن تضايق بعض الناس.</div>`,
      questions: [
        { type: "mcq", q: "transition:", o: ["انتقال سلس", "حركة دائمة", "تحويل", "لا"], a: 0 },
        { type: "mcq", q: "transform:", o: ["تحويل", "انتقال", "حركة", "لا"], a: 0 },
        { type: "mcq", q: "translate:", o: ["تحريك", "تكبير", "دوران", "إمالة"], a: 0 },
        { type: "mcq", q: "scale:", o: ["تكبير", "تحريك", "دوران", "إمالة"], a: 0 },
        { type: "mcq", q: ":hover:", o: ["عند التحويم", "عند النقر", "عند التركيز", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي button transition", keywords: ["button", "transition:"], hint: "button { transition: all .3s; }", starter: "button { transition: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 transform", keywords: ["h1", "transform:"], hint: "h1 { transform: scale(1.1); }", starter: "h1 { transform: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "rotate:", o: ["دوران", "تحريك", "تكبير", "إمالة"], a: 0 },
        { type: "mcq", q: "@keyframes:", o: ["تعريف حركة", "انتقال", "تحويل", "لا"], a: 0 },
        { type: "mcq", q: "animation:", o: ["تطبيق حركة", "انتقال", "تحويل", "لا"], a: 0 },
        { type: "mcq", q: ":focus:", o: ["تركيز", "تحويم", "نقر", "لا"], a: 0 },
        { type: "mcq", q: ":nth-child:", o: ["طفل محدد", "أول", "أخير", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب animation", keywords: ["animation:"], hint: ".b { animation: fadeIn 1s; }", starter: ".b { animation: ; }" },
        { type: "code", lang: "css", q: "اكتب transform rotate", keywords: ["transform:", "rotate"], hint: "button { transform: rotate(45deg); }", starter: "button { transform: ; }" }
      ]
    },
    {
      title: "Media Queries والتجاوب",
      explanation: `<h4>Media Queries والتجاوب</h4><table class="lx"><tr><th>الكود</th><th>بيعمل إيه</th></tr><tr><td><code dir="ltr">.menu { display: flex; }</code></td><td>على الشاشات الكبيرة، القايمة أفقية.</td></tr><tr><td><code dir="ltr">@media (max-width: 768px) {</code></td><td>القواعد اللي جوه بتتطبق بس لو عرض الشاشة 768 بكسل أو أقل.</td></tr><tr><td><code dir="ltr">.menu { display: block; }</code></td><td>على الموبايل، القايمة بتتحول لعمود.</td></tr><tr><td><code dir="ltr">}</code></td><td>يقفل قاعدة الـ media query.</td></tr></table><div class="note">⚠️ من غير meta viewport في الـ head، الموبايل ما بيطبقش الـ media queries صح.</div>`,
      questions: [
        { type: "mcq", q: "media query:", o: ["@media", "media", "@query", "query"], a: 0 },
        { type: "mcq", q: "للموبايل:", o: ["max-width", "min-width", "width", "fixed"], a: 0 },
        { type: "mcq", q: "للديسكتوب:", o: ["min-width", "max-width", "fixed", "width"], a: 0 },
        { type: "mcq", q: "vw:", o: ["عرض الشاشة", "الارتفاع", "الأب", "الجذر"], a: 0 },
        { type: "mcq", q: "rem:", o: ["الجذر", "الأب", "الشاشة", "ثابت"], a: 0 },
        { type: "code", lang: "css", q: "اكتب media query للموبايل (max-width)", keywords: ["@media", "max-width:"], hint: "@media (max-width: 600px) { }", starter: "@media (max-width: 600px) { }" },
        { type: "code", lang: "css", q: "اكتب قاعدة img مع max-width", keywords: ["img", "max-width:"], hint: "img { max-width: 100%; }", starter: "img { max-width: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "vh:", o: ["ارتفاع الشاشة", "العرض", "الأب", "الجذر"], a: 0 },
        { type: "mcq", q: "em:", o: ["الأب", "الجذر", "الشاشة", "ثابت"], a: 0 },
        { type: "mcq", q: "Mobile First:", o: ["ابدأ بالموبايل", "بالديسكتوب", "كله", "لا"], a: 0 },
        { type: "mcq", q: "viewport meta:", o: ["أساس التجاوب", "لون", "حجم", "لا"], a: 0 },
        { type: "mcq", q: "100%:", o: ["نسبة للأب", "ثابت", "لا", "عشوائي"], a: 0 },
        { type: "code", lang: "css", q: "اكتب @media للديسكتوب min-width", keywords: ["@media", "min-width:"], hint: "@media (min-width: 1024px) { }", starter: "@media (min-width: 1024px) { }" },
        { type: "code", lang: "css", q: "اكتب قاعدة div width 100%", keywords: ["div", "width:"], hint: "div { width: 100%; }", starter: "div { width: ; }" }
      ]
    }
  ]
};

COURSES.js = {
  id: "js", name: "JavaScript", desc: "لغة برمجة الويب", icon: "🚀", badge: "badge-js",
  levels: [
    {
      title: "مقدمة في JavaScript",
      explanation: `<h3>أول برنامج: كشك الأمل</h3><p>هنبني تطبيق صغير لكشك بقالة، وكل مستوى هيضيف حاجة جديدة للتطبيق.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">const اسم = "كشك الأمل";</code></td><td>1. ينشئ ثابتاً اسمه اسم، ويخزّن فيه النص كشك الأمل.</td></tr><tr><td><code dir="ltr">console.log("أهلاً بك في " + اسم);</code></td><td>2. يجمع النص أهلاً بك في مع قيمة اسم، فتصبح الجملة كاملة، ويطبعها.</td></tr></table><p><strong>الناتج في الكونسول:</strong> أهلاً بك في كشك الأمل</p><div class="note">⚠️ تأكد أن الحروف الكبيرة والصغيرة مكتوبة صح، فـ console غير Console.</div>`,
      questions: [
        { type: "mcq", q: "JavaScript هي لغة:", o: ["برمجة", "توصيف", "استعلام", "تنسيق"], a: 0 },
        { type: "mcq", q: "console.log تطبع فين؟", o: ["Console (للمطور)", "الصفحة", "نافذة", "ملف"], a: 0 },
        { type: "mcq", q: "متغير يمكن تغييره:", o: ["let", "const", "class", "fixed"], a: 0 },
        { type: "mcq", q: "ثابت لا يتغير:", o: ["const", "let", "var", "no"], a: 0 },
        { type: "mcq", q: "defer تعني:", o: ["تنفيذ بعد HTML", "تنفيذ فوري", "حذف", "تجميد"], a: 0 },
        { type: "code", lang: "js", q: "اكتب console.log بأي نص", keywords: ["console.log"], hint: "console.log(\"مرحباً\");", starter: "console.log(\"\");" },
        { type: "code", lang: "js", q: "اكتب let اسمه x وقيمته 10", keywords: ["let", "x", "=10"], hint: "let x = 10;", starter: "let x = ;" }
      ],
      altQuestions: [
        { type: "mcq", q: "alert تعمل إيه؟", o: ["نافذة تنبيه", "طباعة console", "كتابة صفحة", "حفظ ملف"], a: 0 },
        { type: "mcq", q: "const تسمح بـ:", o: ["منع تغيير القيمة", "تغيير القيمة", "حذفها", "لا شيء"], a: 0 },
        { type: "mcq", q: "let تسمح بـ:", o: ["تغيير القيمة", "منع التغيير", "الحذف", "لا شيء"], a: 0 },
        { type: "mcq", q: "ربط خارجي:", o: ["&lt;script src&gt;", "&lt;link&gt;", "&lt;style&gt;", "&lt;js&gt;"], a: 0 },
        { type: "mcq", q: "var مقارنة بـ let:", o: ["أقدم", "أحدث", "أسرع", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب alert بأي نص", keywords: ["alert"], hint: "alert(\"تنبيه\");", starter: "alert(\"\");" },
        { type: "code", lang: "js", q: "اكتب const اسمه y وقيمته 5", keywords: ["const", "y", "=5"], hint: "const y = 5;", starter: "const y = ;" }
      ]
    },
    {
      title: "الأنواع والعمليات",
      explanation: `<h3>المتغيرات: رصيد الكشك</h3><p>الكشك عنده رصيد، وكل ما نشتري منه يقل الرصيد.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">let رصيد = 100;</code></td><td>1. ينشئ متغيراً اسمه رصيد، ويخزّن فيه 100. استخدمنا let لأن الرصيد هيتغير.</td></tr><tr><td><code dir="ltr">رصيد = رصيد - 20;</code></td><td>2. يحسب 100 - 20 = 80، ويخزّن الناتج في رصيد من جديد، فالقيمة القديمة تختفي.</td></tr><tr><td><code dir="ltr">console.log(رصيد);</code></td><td>3. يطبع القيمة الحالية للرصيد، وهي 80.</td></tr></table><p><strong>الناتج في الكونسول:</strong> 80</p><div class="tip">💡 استخدم const للقيم اللي مش هتتغير، و let للقيم اللي هتتغير.</div>`,
      questions: [
        { type: "mcq", q: "10 + 5 =", o: ["15", "105", "510", "خطأ"], a: 0 },
        { type: "mcq", q: "17 % 5 =", o: ["2", "3", "0", "1"], a: 0 },
        { type: "mcq", q: "2 ** 3 =", o: ["8", "6", "5", "9"], a: 0 },
        { type: "mcq", q: "مساواة صارمة:", o: ["===", "==", "=", "!="], a: 0 },
        { type: "mcq", q: "&& تعني:", o: ["AND", "OR", "NOT", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب let sum = 5 + 3", keywords: ["let", "sum", "=5+3"], hint: "let sum = 5 + 3;", starter: "let sum = ;" },
        { type: "code", lang: "js", q: "اكتب const name وقيمته أي نص", keywords: ["const", "name", "="], hint: "const name = \"أحمد\";", starter: "const name = ;" }
      ],
      altQuestions: [
        { type: "mcq", q: "النوع في \"5\":", o: ["String", "Number", "Boolean", "Object"], a: 0 },
        { type: "mcq", q: "null نوعه:", o: ["Object", "Null", "Undefined", "Boolean"], a: 0 },
        { type: "mcq", q: "!== تعني:", o: ["لا تساوي صارمة", "تساوي", "أكبر", "أصغر"], a: 0 },
        { type: "mcq", q: "Template literal:", o: ["\`نص \${var}\`", "\"نص\"", "'نص'", "لا"], a: 0 },
        { type: "mcq", q: "true نوعه:", o: ["Boolean", "Number", "String", "Object"], a: 0 },
        { type: "code", lang: "js", q: "اكتب let age = 25", keywords: ["let", "age", "=25"], hint: "let age = 25;", starter: "let age = ;" },
        { type: "code", lang: "js", q: "اكتب let total = 10 - 3", keywords: ["let", "total", "=10-3"], hint: "let total = 10 - 3;", starter: "let total = ;" }
      ]
    },
    {
      title: "الشروط",
      explanation: `<h3>الشروط: هل الرصيد يكفي؟</h3><p>قبل ما نشتري حاجة، نتأكد إن الرصيد كافي.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">const رصيد = 80;</code></td><td>1. يحفظ الرصيد الحالي 80.</td></tr><tr><td><code dir="ltr">if (رصيد &gt;= 50) {</code></td><td>2. يسأل: هل الرصيد 50 أو أكتر؟ 80 أكبر من 50، فالإجابة نعم، فيدخل داخل الأقواس.</td></tr><tr><td><code dir="ltr">console.log("تقدر تشتري");</code></td><td>3. يطبع تقدر تشتري لأن الشرط تحقق.</td></tr><tr><td><code dir="ltr">} else {</code></td><td>4. لو الشرط ما تحققش، يتجاهل الكود اللي فوق وينتقل للبديل.</td></tr><tr><td><code dir="ltr">console.log("الرصيد غير كافٍ");</code></td><td>5. لو وصلنا هنا كان هيطبع الرصيد غير كافٍ، لكن ده ما حصلش.</td></tr><tr><td><code dir="ltr">}</code></td><td>6. يقفل الشرط.</td></tr></table><p><strong>الناتج في الكونسول:</strong> تقدر تشتري</p><h4>مقارنة == و ===</h4><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">console.log(5 === "5");</code></td><td>يقارن القيمة والنوع: 5 رقم و"5" نص، فالإجابة false.</td></tr><tr><td><code dir="ltr">console.log(5 == "5");</code></td><td>يحوّل النص لرقم قبل المقارنة، فالإجابة true. لذلك نستخدم === دائماً.</td></tr></table><p><strong>الناتج في الكونسول:</strong> false ثم true</p>`,
      questions: [
        { type: "mcq", q: "AND:", o: ["&&", "||", "!", "+"], a: 0 },
        { type: "mcq", q: "OR:", o: ["||", "&&", "!", "-"], a: 0 },
        { type: "mcq", q: "NOT:", o: ["!", "&&", "||", "="], a: 0 },
        { type: "mcq", q: "ternary:", o: ["? :", "if", "switch", "لا"], a: 0 },
        { type: "mcq", q: "break في switch:", o: ["يوقف التنفيذ", "يكمل", "يحذف", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب شرط if يفحص age > 18", keywords: ["if", "age", ">18"], hint: "if (age > 18) { }", starter: "if (age > 18) { }" },
        { type: "code", lang: "js", q: "اكتب متغير بـ ternary", keywords: ["?"], hint: "let x = 5 > 3 ? \"نعم\" : \"لا\";", starter: "let x = 5 > 3 ? \"\" : \"\";" }
      ],
      altQuestions: [
        { type: "mcq", q: "else:", o: ["بديل الشرط", "شرط ثان", "نهاية", "لا"], a: 0 },
        { type: "mcq", q: "else if:", o: ["شرط إضافي", "بديل", "نهاية", "لا"], a: 0 },
        { type: "mcq", q: "switch:", o: ["حالات متعددة", "if", "for", "لا"], a: 0 },
        { type: "mcq", q: "default:", o: ["افتراضي", "أول", "إيقاف", "لا"], a: 0 },
        { type: "mcq", q: "if:", o: ["شرط", "دورة", "دالة", "كائن"], a: 0 },
        { type: "code", lang: "js", q: "اكتب if مع else", keywords: ["if", "else"], hint: "if (x) { } else { }", starter: "if (x) { } else { }" },
        { type: "code", lang: "js", q: "اكتب switch", keywords: ["switch", "case"], hint: "switch (x) { case 1: break; }", starter: "switch (x) { case 1: break; }" }
      ]
    },
    {
      title: "الحلقات Loops",
      explanation: `<h3>الحلقات: حساب مجموع المشتريات</h3><p>عندنا أسعار ثلاثة منتجات، ونجمعها كلها باستخدام حلقة.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">const أسعار = [5, 3, 10];</code></td><td>1. يحفظ قائمة أسعار: التفاح 5، والخبز 3، واللبن 10.</td></tr><tr><td><code dir="ltr">let مجموع = 0;</code></td><td>2. يبدأ المجموع من صفر، وهيزيد كل مرة نجمع سعر.</td></tr><tr><td><code dir="ltr">for (let i = 0; i &lt; أسعار.length; i++) {</code></td><td>3. يبدأ i من 0، ويكرر طالما i أقل من عدد الأسعار (3). كل دورة يزوّد i بواحد.</td></tr><tr><td><code dir="ltr">  مجموع = مجموع + أسعار[i];</code></td><td>4. في كل دورة، يضيف سعر المنتج رقم i إلى المجموع. في الدورة الأولى يضيف 5، ثم 3، ثم 10.</td></tr><tr><td><code dir="ltr">}</code></td><td>5. يقفل الحلقة بعد ما تخلص الدورات الـ 3.</td></tr><tr><td><code dir="ltr">console.log(مجموع);</code></td><td>6. يطبع المجموع النهائي.</td></tr></table><p><strong>الناتج في الكونسول:</strong> 18</p><div class="note">⚠️ الترقيم في المصفوفة يبدأ من 0، فأول عنصر هو أسعار[0].</div>`,
      questions: [
        { type: "mcq", q: "for:", o: ["for (let i=0; i<5; i++)", "for i", "loop", "لا"], a: 0 },
        { type: "mcq", q: "while:", o: ["ما دام الشرط", "دائماً", "مرة", "لا"], a: 0 },
        { type: "mcq", q: "do...while:", o: ["مرة على الأقل", "لا", "دائماً", "لا"], a: 0 },
        { type: "mcq", q: "for...of:", o: ["مصفوفات", "كائنات", "نصوص فقط", "لا"], a: 0 },
        { type: "mcq", q: "break:", o: ["خروج", "تخطي", "تكرار", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب for من 0 إلى 5", keywords: ["for", "i=0", "i<"], hint: "for (let i = 0; i < 5; i++) { }", starter: "for (let i = 0; i < 5; i++) { }" },
        { type: "code", lang: "js", q: "اكتب while", keywords: ["while"], hint: "let i = 0; while (i < 5) { i++; }", starter: "let i = 0; while (i < 5) { i++; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "continue:", o: ["تخطي", "خروج", "تكرار", "لا"], a: 0 },
        { type: "mcq", q: "for...in:", o: ["كائنات", "مصفوفات", "نصوص", "لا"], a: 0 },
        { type: "mcq", q: "i++:", o: ["+1", "-1", "لا", "*2"], a: 0 },
        { type: "mcq", q: "do:", o: ["مرة على الأقل", "صفر", "لا", "دائماً"], a: 0 },
        { type: "mcq", q: "of:", o: ["مصفوفات", "كائنات", "نصوص", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب for من 1 إلى 10", keywords: ["for", "i=1"], hint: "for (let i = 1; i < 11; i++) { }", starter: "for (let i = 1; i < 11; i++) { }" },
        { type: "code", lang: "js", q: "اكتب break داخل for", keywords: ["for", "break"], hint: "for (let i=0; i<5; i++) { break; }", starter: "for (let i=0; i<5; i++) { break; }" }
      ]
    },
    {
      title: "الدوال Functions",
      explanation: `<h3>الدوال: حساب سعر الكمية</h3><p>نكتب دالة تحسب ثمن منتج حسب الكمية، ونستدعيها كلما احتجناها.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">function احسب_السعر(سعر, كمية) {</code></td><td>1. يعرّف دالة اسمها احسب_السعر، وتستقبل مدخلين: السعر والكمية.</td></tr><tr><td><code dir="ltr">  return سعر * كمية;</code></td><td>2. يضرب السعر في الكمية، ويُرجع الناتج لمن استدعى الدالة.</td></tr><tr><td><code dir="ltr">}</code></td><td>3. يقفل الدالة.</td></tr><tr><td><code dir="ltr">const ثمن = احسب_السعر(5, 4);</code></td><td>4. يستدعي الدالة بالسعر 5 والكمية 4. الدالة تحسب 5 × 4 = 20، ويتخزن 20 في ثمن.</td></tr><tr><td><code dir="ltr">console.log(ثمن);</code></td><td>5. يطبع 20.</td></tr></table><p><strong>الناتج في الكونسول:</strong> 20</p><div class="note">⚠️ لو نسيت return، الدالة هتُرجع undefined، والثمن هيكون فاضي.</div>`,
      questions: [
        { type: "mcq", q: "تعريف دالة:", o: ["function name()", "def", "fn", "لا"], a: 0 },
        { type: "mcq", q: "Arrow:", o: ["() => {}", "function", "=>", "لا"], a: 0 },
        { type: "mcq", q: "return:", o: ["إرجاع قيمة وتوقف", "خروج فقط", "تكرار", "لا"], a: 0 },
        { type: "mcq", q: "قيمة افتراضية:", o: ["function f(x=5)", "f(5)", "default", "لا"], a: 0 },
        { type: "mcq", q: "Rest:", o: ["...args", "args", "[]args", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب دالة function اسمها greet", keywords: ["function", "greet"], hint: "function greet() { }", starter: "function greet() { }" },
        { type: "code", lang: "js", q: "اكتب arrow function اسمها add", keywords: ["add", "=>"], hint: "const add = (a, b) => a + b;", starter: "const add = () => ;" }
      ],
      altQuestions: [
        { type: "mcq", q: "Scope عام:", o: ["في كل مكان", "داخل الدالة", "ملف", "لا"], a: 0 },
        { type: "mcq", q: "Scope محلي:", o: ["داخل الدالة", "عام", "لا", "كل"], a: 0 },
        { type: "mcq", q: "سهم:", o: ["=>", "->", "<-", "="], a: 0 },
        { type: "mcq", q: "بدون return:", o: ["undefined", "null", "0", "لا"], a: 0 },
        { type: "mcq", q: "callback:", o: ["دالة كمعامل", "متغير", "كائن", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب دالة ترجع نص", keywords: ["function", "return"], hint: "function f() { return \"نص\"; }", starter: "function f() { return \"\"; }" },
        { type: "code", lang: "js", q: "اكتب arrow function", keywords: ["=>"], hint: "const f = () => 5;", starter: "const f = () => ;" }
      ]
    },
    {
      title: "المصفوفات Arrays",
      explanation: `<h3>المصفوفات: قائمة المنتجات</h3><p>نخزّن أسماء المنتجات في قائمة، ونضيف عليها منتج جديد.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">const منتجات = ["تفاح", "خبز", "لبن"];</code></td><td>1. ينشئ قائمة فيها 3 منتجات، رقمها 0 و1 و2.</td></tr><tr><td><code dir="ltr">console.log(منتجات[0]);</code></td><td>2. يطبع العنصر رقم 0، وهو تفاح.</td></tr><tr><td><code dir="ltr">منتجات.push("أرز");</code></td><td>3. يضيف أرز في آخر القائمة، فتصبح 4 منتجات.</td></tr><tr><td><code dir="ltr">console.log(منتجات.length);</code></td><td>4. يطبع عدد المنتجات الحالي، وهو 4.</td></tr></table><p><strong>الناتج في الكونسول:</strong> تفاح، ثم 4</p><h4>filter: المنتجات التي اسمها أقصر من 4 حروف</h4><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">const قصيرة = منتجات.filter(م =&gt; م.length &lt; 4);</code></td><td>يمر على كل منتج، ويحتفظ بالمنتجات التي عدد حروفها أقل من 4.</td></tr><tr><td><code dir="ltr">console.log(قصيرة);</code></td><td>يطبع المنتجات المختارة.</td></tr></table><p><strong>الناتج في الكونسول:</strong> ['خبز', 'لبن']</p>`,
      questions: [
        { type: "mcq", q: "الوصول لأول عنصر:", o: ["arr[0]", "arr(0)", "arr.0", "لا"], a: 0 },
        { type: "mcq", q: "الطول:", o: ["length", "size", "count", "لا"], a: 0 },
        { type: "mcq", q: "إضافة نهاية:", o: ["push", "pop", "add", "لا"], a: 0 },
        { type: "mcq", q: "map:", o: ["تحويل كل عنصر", "فلترة", "إيجاد", "لا"], a: 0 },
        { type: "mcq", q: "filter:", o: ["فلترة", "تحويل", "إيجاد", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب مصفوفة const arr = [1,2,3]", keywords: ["const", "arr", "[1,2,3]"], hint: "const arr = [1, 2, 3];", starter: "const arr = [];" },
        { type: "code", lang: "js", q: "اكتب arr.push لإضافة عنصر", keywords: ["arr", "push"], hint: "arr.push(4);", starter: "arr.push();" }
      ],
      altQuestions: [
        { type: "mcq", q: "pop:", o: ["إزالة نهاية", "إضافة", "بداية", "لا"], a: 0 },
        { type: "mcq", q: "unshift:", o: ["إضافة بداية", "نهاية", "حذف", "لا"], a: 0 },
        { type: "mcq", q: "shift:", o: ["إزالة بداية", "إضافة", "نهاية", "لا"], a: 0 },
        { type: "mcq", q: "reduce:", o: ["تجميع", "فلترة", "تحويل", "لا"], a: 0 },
        { type: "mcq", q: "slice:", o: ["قطعة بدون تعديل", "تعديل", "حذف", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب arr.map", keywords: ["map"], hint: "arr.map(x => x * 2);", starter: "arr.map(x => );" },
        { type: "code", lang: "js", q: "اكتب مصفوفة فارغة", keywords: ["let", "=[]"], hint: "let arr = [];", starter: "let arr = [];" }
      ]
    },
    {
      title: "الكائنات Objects",
      explanation: `<h3>الكائنات: بيانات المنتج</h3><p>كل منتج له اسم وسعر، نجمعهم في كائن واحد.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">const منتج = {</code></td><td>1. ينشئ كائناً يمثل منتجاً واحداً.</td></tr><tr><td><code dir="ltr">  الاسم: "تفاح",</code></td><td>2. خاصية اسمها الاسم، قيمتها تفاح.</td></tr><tr><td><code dir="ltr">  السعر: 5</code></td><td>3. خاصية اسمها السعر، قيمتها 5.</td></tr><tr><td><code dir="ltr">};</code></td><td>4. يقفل الكائن.</td></tr><tr><td><code dir="ltr">console.log(منتج.الاسم);</code></td><td>5. يقرأ خاصية الاسم ويطبع تفاح.</td></tr><tr><td><code dir="ltr">منتج.السعر = 6;</code></td><td>6. يغيّر قيمة السعر إلى 6، فالاسم يفضل كما هو.</td></tr><tr><td><code dir="ltr">console.log(منتج.السعر);</code></td><td>7. يطبع السعر الجديد، وهو 6.</td></tr></table><p><strong>الناتج في الكونسول:</strong> تفاح، ثم 6</p><div class="tip">💡 الكائن بيجمع بيانات المنتج الواحد في مكان واحد، وده أوضح من متغيرات منفصلة.</div>`,
      questions: [
        { type: "mcq", q: "الوصول:", o: ["obj.key", "obj(key)", "obj->key", "لا"], a: 0 },
        { type: "mcq", q: "الوصول بقوس:", o: ["obj[\"key\"]", "obj(key)", "obj->key", "لا"], a: 0 },
        { type: "mcq", q: "حذف خاصية:", o: ["delete", "remove", "obj.delete", "لا"], a: 0 },
        { type: "mcq", q: "المفاتيح:", o: ["Object.keys", "Object.values", "entries", "لا"], a: 0 },
        { type: "mcq", q: "this:", o: ["الكائن الحالي", "عام", "لا", "undefined"], a: 0 },
        { type: "code", lang: "js", q: "اكتب كائن const user يحتوي على name", keywords: ["const", "user", "{", "name"], hint: "const user = { name: \"أحمد\" };", starter: "const user = { name: \"\" };" },
        { type: "code", lang: "js", q: "اكتب Object.keys", keywords: ["Object.keys"], hint: "Object.keys(user);", starter: "Object.keys();" }
      ],
      altQuestions: [
        { type: "mcq", q: "values:", o: ["Object.values", "keys", "entries", "لا"], a: 0 },
        { type: "mcq", q: "destructuring:", o: ["const {a}=obj", "const a=obj", "obj[]", "لا"], a: 0 },
        { type: "mcq", q: "نسخة:", o: ["{...obj}", "obj.copy", "clone()", "لا"], a: 0 },
        { type: "mcq", q: "freeze:", o: ["منع كل تعديل", "منع الإضافة فقط", "يسمح بالكل", "لا"], a: 0 },
        { type: "mcq", q: "optional chaining:", o: ["?.", "??", "!!", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب كائن يحتوي على name و age", keywords: ["{", "name", "age"], hint: "const u = { name: \"a\", age: 20 };", starter: "const u = { name: \"\", age: 0 };" },
        { type: "code", lang: "js", q: "اكتب user.name", keywords: ["user.name"], hint: "user.name;", starter: "user.name;" }
      ]
    },
    {
      title: "DOM Manipulation",
      explanation: `<h3>الصفحة: عرض إجمالي الفاتورة</h3><p>نعرض مجموع الفاتورة داخل الصفحة، ونحدّثه عند الضغط على زر.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">const عنصر = document.querySelector("#الإجمالي");</code></td><td>1. يبحث في الصفحة عن العنصر اللي معرفه الإجمالي، ويحفظه في عنصر.</td></tr><tr><td><code dir="ltr">const زر = document.querySelector("#زر-إضافة");</code></td><td>2. يبحث عن الزر اللي معرفه زر-إضافة.</td></tr><tr><td><code dir="ltr">let إجمالي = 0;</code></td><td>3. يبدأ الإجمالي من صفر.</td></tr><tr><td><code dir="ltr">زر.addEventListener("click", () =&gt; {</code></td><td>4. يستمع للضغط على الزر، وعند الضغط ينفّذ الدالة اللي بعده.</td></tr><tr><td><code dir="ltr">  إجمالي = إجمالي + 5;</code></td><td>5. يضيف 5 (سعر التفاح) إلى الإجمالي.</td></tr><tr><td><code dir="ltr">  عنصر.textContent = إجمالي;</code></td><td>6. يكتب القيمة الجديدة داخل العنصر، فتظهر في الصفحة مباشرة.</td></tr><tr><td><code dir="ltr">});</code></td><td>7. يقفل الدالة.</td></tr></table><p><strong>الناتج في الكونسول:</strong> كل ضغطة على الزر تزوّد 5 في الصفحة</p><div class="note">⚠️ textContent آمن لعرض النصوص، أما innerHTML فقد ينفّذ كوداً غير آمن إذا جاء من المستخدم.</div>`,
      questions: [
        { type: "mcq", q: "بالـ selector:", o: ["querySelector", "select", "get", "لا"], a: 0 },
        { type: "mcq", q: "كل العناصر:", o: ["querySelectorAll", "querySelector", "all", "لا"], a: 0 },
        { type: "mcq", q: "نص فقط (آمن):", o: ["textContent", "innerHTML", "innerText", "لا"], a: 0 },
        { type: "mcq", q: "إضافة class:", o: ["classList.add", "remove", "toggle", "لا"], a: 0 },
        { type: "mcq", q: "إنشاء عنصر:", o: ["createElement", "new", "element", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب querySelector لاختيار h1", keywords: ["querySelector"], hint: "document.querySelector(\"h1\");", starter: "document.querySelector();" },
        { type: "code", lang: "js", q: "اكتب addEventListener لـ click", keywords: ["addEventListener", "click"], hint: "el.addEventListener(\"click\", fn);", starter: "el.addEventListener(\"click\", () => { });" }
      ],
      altQuestions: [
        { type: "mcq", q: "إزالة class:", o: ["classList.remove", "add", "toggle", "لا"], a: 0 },
        { type: "mcq", q: "إضافة عنصر:", o: ["appendChild", "addChild", "push", "لا"], a: 0 },
        { type: "mcq", q: "HTML:", o: ["innerHTML", "textContent", "innerText", "لا"], a: 0 },
        { type: "mcq", q: "toggle:", o: ["يضيف/يشيل", "يضيف فقط", "يشيل فقط", "لا"], a: 0 },
        { type: "mcq", q: "getElementById:", o: ["بالـ id", "بالـ class", "بالـ tag", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب getElementById", keywords: ["getElementById"], hint: "document.getElementById(\"app\");", starter: "document.getElementById();" },
        { type: "code", lang: "js", q: "اكتب classList.add", keywords: ["classList.add"], hint: "el.classList.add(\"active\");", starter: "el.classList.add();" }
      ]
    },
    {
      title: "ES6+ الحديثة",
      explanation: `<h3>ES6: كتابة أوضح</h3><p>نستخدم أدوات حديثة لتجعل الكود أقصر وأوضح.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">const منتج = "تفاح";</code></td><td>1. يحفظ اسم المنتج تفاح.</td></tr><tr><td><code dir="ltr">const سعر = 5;</code></td><td>2. يحفظ السعر 5.</td></tr><tr><td><code dir="ltr">console.log(&#96;$&#123;منتج} سعره $&#123;سعر} جنيه&#96;);</code></td><td>3. يكتب النص داخل علامات الـ backtick، ويضع قيمة كل متغير داخل $&#123;} مكانه، فيطبع: تفاح سعره 5 جنيه.</td></tr><tr><td><code dir="ltr">const [أول, ثاني] = ['تفاح', 'خبز'];</code></td><td>4. يوزّع عناصر القائمة: أول يأخذ تفاح، وثاني يأخذ خبز.</td></tr><tr><td><code dir="ltr">console.log(ثاني);</code></td><td>5. يطبع خبز.</td></tr></table><p><strong>الناتج في الكونسول:</strong> تفاح سعره 5 جنيه، ثم خبز</p><div class="note">⚠️ الـ backtick هو الحرف الموجود أعلى يسار لوحة المفاتيح، وليس علامة التنصيص.</div>`,
      questions: [
        { type: "mcq", q: "Template:", o: ["\`نص \${var}\`", "\"نص\"", "'نص'", "لا"], a: 0 },
        { type: "mcq", q: "Spread:", o: ["...", "..", "*", "لا"], a: 0 },
        { type: "mcq", q: "rest:", o: ["...", "..", "*", "لا"], a: 0 },
        { type: "mcq", q: "export:", o: ["تصدير", "استيراد", "حذف", "لا"], a: 0 },
        { type: "mcq", q: "optional:", o: ["?.", "??", "!!", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب spread لمصفوفة", keywords: ["..."], hint: "const copy = [...arr];", starter: "const copy = [...arr];" },
        { type: "code", lang: "js", q: "اكتب template literal", keywords: ["\`", "\${"], hint: "\`أهلاً \${name}\`", starter: "\`أهلاً \${name}\`" }
      ],
      altQuestions: [
        { type: "mcq", q: "import:", o: ["استيراد", "تصدير", "حذف", "لا"], a: 0 },
        { type: "mcq", q: "nullish:", o: ["??", "?.", "||", "لا"], a: 0 },
        { type: "mcq", q: "arrow:", o: ["=>", "->", "<-", "لا"], a: 0 },
        { type: "mcq", q: "destruct array:", o: ["[a,b]=", "{a}=", "a=", "لا"], a: 0 },
        { type: "mcq", q: "let scope:", o: ["block", "function", "global", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب destructuring لكائن", keywords: ["const", "{", "}"], hint: "const { name } = user;", starter: "const { name } = user;" },
        { type: "code", lang: "js", q: "اكتب optional chaining", keywords: ["?."], hint: "user?.name;", starter: "user?.name;" }
      ]
    },
    {
      title: "Promises و async/await",
      explanation: `<h3>الوعود وasync/await: تحميل الأسعار</h3><p>نحاكي تحميل أسعار المنتجات من السيرفر، وهي عملية تأخذ وقتاً.</p><table class="lx"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir="ltr">const تحميل = new Promise((resolve) =&gt; {</code></td><td>1. ينشئ وعداً بالأسعار. resolve تعني أن الوعد نجح وسيُرجع قيمة.</td></tr><tr><td><code dir="ltr">  setTimeout(() =&gt; resolve({ تفاح: 5, خبز: 3 }), 1000);</code></td><td>2. ينتظر ثانية واحدة، ثم يُرجع كائناً فيه سعر التفاح والخبز.</td></tr><tr><td><code dir="ltr">});</code></td><td>3. يقفل الوعد.</td></tr><tr><td><code dir="ltr">async function اعرض_الأسعار() {</code></td><td>4. يعرّف دالة async، وهذا يسمح باستخدام await داخلها.</td></tr><tr><td><code dir="ltr">  const أسعار = await تحميل;</code></td><td>5. ينتظر حتى ينتهي الوعد، ثم يخزّن الأسعار في أسعار.</td></tr><tr><td><code dir="ltr">  console.log(أسعار.تفاح);</code></td><td>6. يطبع سعر التفاح بعد انتهاء التحميل.</td></tr><tr><td><code dir="ltr">}</code></td><td>7. يقفل الدالة.</td></tr><tr><td><code dir="ltr">اعرض_الأسعار();</code></td><td>8. يشغّل الدالة.</td></tr></table><p><strong>الناتج في الكونسول:</strong> 5 بعد ثانية واحدة</p><div class="note">⚠️ الدالة async تُرجع دائماً Promise. لو نسيت await، هتحصل على الوعد نفسه لا على القيمة.</div>`,
      questions: [
        { type: "mcq", q: "Promise حالات:", o: ["3", "2", "4", "1"], a: 0 },
        { type: "mcq", q: "pending:", o: ["انتظار", "نجح", "فشل", "لا"], a: 0 },
        { type: "mcq", q: "fulfilled:", o: ["نجح", "فشل", "انتظار", "لا"], a: 0 },
        { type: "mcq", q: ".then:", o: ["نجاح", "فشل", "انتظار", "لا"], a: 0 },
        { type: "mcq", q: "await:", o: ["انتظار Promise", "تجاهل", "لا", "حذف"], a: 0 },
        { type: "code", lang: "js", q: "اكتب async function", keywords: ["async", "function"], hint: "async function f() { }", starter: "async function f() { }" },
        { type: "code", lang: "js", q: "اكتب await fetch", keywords: ["await", "fetch"], hint: "await fetch(url);", starter: "await fetch();" }
      ],
      altQuestions: [
        { type: "mcq", q: ".catch:", o: ["فشل", "نجاح", "انتظار", "لا"], a: 0 },
        { type: "mcq", q: ".finally:", o: ["دائماً", "نجاح", "فشل", "لا"], a: 0 },
        { type: "mcq", q: "async:", o: ["غير متزامنة", "متزامنة", "لا", "حذف"], a: 0 },
        { type: "mcq", q: "Promise.all:", o: ["ينتظر الكل", "بعض", "لا", "حذف"], a: 0 },
        { type: "mcq", q: "rejected:", o: ["فشل", "نجح", "انتظار", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب new Promise", keywords: ["new Promise"], hint: "new Promise((r) => {});", starter: "new Promise((r) => {});" },
        { type: "code", lang: "js", q: "اكتب .then", keywords: ["then"], hint: "p.then(r => {});", starter: "p.then(r => {});" }
      ]
    }
  ]
};
          
// ===== مسار تحسين محركات البحث (SEO) =====
COURSES.seo = {
  "id": "seo",
  "name": "SEO تقني",
  "desc": "أساسيات تحسين الموقع للظهور في نتائج البحث",
  "icon": "🔍",
  "badge": "badge-seo",
  "levels": [
    {
      "title": "01 خريطة الموقع (sitemap)",
      "explanation": "<h3>ما هي خريطة الموقع؟</h3><p>ملف <code>sitemap.xml</code> بيعرض قايمة بكل الروابط المهمة في موقعك، عشان محركات البحث تعرف الصفحات بسرعة حتى لو مش مربوطة ببعض.</p><pre><code>&lt;?xml version=\"1.0\" encoding=\"UTF-8\"?&gt;\n&lt;urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"&gt;\n  &lt;url&gt;\n    &lt;loc&gt;https://example.com/&lt;/loc&gt;\n    &lt;lastmod&gt;2026-12-01&lt;/lastmod&gt;\n  &lt;/url&gt;\n&lt;/urlset&gt;</code></pre><div class=\"tip\">💡 اعمل الملف في جذر الموقع، وأضف رابطه في robots.txt، وقدّمه في Google Search Console.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الهدف الأساسي من ملف sitemap.xml؟",
          "o": [
            "تسريع الموقع على الموبايل",
            "مساعدة محركات البحث على اكتشاف صفحات الموقع",
            "تشفير الاتصال بين المتصفح والخادم",
            "تغيير تصميم الصفحات"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أين يُوضع ملف sitemap.xml عادةً؟",
          "o": [
            "داخل مجلد الصور",
            "في جذر الموقع",
            "داخل ملف CSS",
            "في نهاية كل صفحة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما العنصر الذي يحتوي على رابط الصفحة داخل الخريطة؟",
          "o": [
            "&lt;link&gt;",
            "&lt;loc&gt;",
            "&lt;meta&gt;",
            "&lt;title&gt;"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل تضمن خريطة الموقع ترتيب الصفحة في نتائج البحث؟",
          "o": [
            "نعم، دائماً",
            "لا، هي تساعد على الاكتشاف فقط",
            "نعم، إذا كانت أكثر من 100 رابط",
            "لا، لأنها تُستخدم فقط للمتاجر الإلكترونية"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أي امتداد ملف يُستخدم عادةً لخريطة الموقع؟",
          "o": [
            "html",
            "xml",
            "css",
            "png"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أي وسم يحدد تاريخ آخر تعديل للصفحة داخل الخريطة؟",
          "o": [
            "lastmod",
            "alt",
            "title",
            "canonical"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لماذا نضيف رابط الخريطة إلى robots.txt؟",
          "o": [
            "لتسريع الصور",
            "ليجدها الزاحف بسهولة",
            "لتغيير الخط",
            "لمنع الزوار"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل يُفضّل إدراج الصفحات المحظورة بوسم noindex في الخريطة؟",
          "o": [
            "نعم دائماً",
            "لا، يُفضّل استبعادها",
            "نعم لكل الصفحات",
            "لا يهم"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الحد المعروف لعدد الروابط في ملف خريطة واحد؟",
          "o": [
            "10 روابط",
            "حوالي 50,000 رابط",
            "100 رابط",
            "لا يوجد حد"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل بعد إنشاء الخريطة لإعلام جوجل بها؟",
          "o": [
            "تحذفها",
            "تقدّمها في Google Search Console",
            "تضعها داخل الصور",
            "تغيّر اسمها يومياً"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "02 ملف robots.txt",
      "explanation": "<h3>ما هو robots.txt؟</h3><p>ملف نصي في جذر الموقع بيوضح لمحركات البحث (Crawlers) أي المسارات مسموح لها تزورها، وأيها ممنوع.</p><pre><code>User-agent: *\nDisallow: /admin/\nSitemap: https://example.com/sitemap.xml</code></pre><div class=\"note\">⚠️ منع صفحة في robots.txt ما بيخليهاش تختفي من نتائج البحث. عشان تمنع الفهرسة استخدم <code>noindex</code>.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "أين يجب أن يوجد ملف robots.txt؟",
          "o": [
            "في مجلد الصور",
            "في جذر النطاق مثل example.com/robots.txt",
            "داخل كل صفحة HTML",
            "في مجلد CSS"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يفعل التوجيه Disallow؟",
          "o": [
            "يمنع الزوار من فتح الصفحة",
            "يطلب من الزاحفين عدم زيارة المسار المحدد",
            "يحذف الصفحة من الاستضافة",
            "يشفّر المحتوى"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "إذا أردت إخفاء صفحة من نتائج البحث، ماذا تستخدم؟",
          "o": [
            "Disallow في robots.txt فقط",
            "noindex",
            "alt",
            "viewport"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا نضيف في robots.txt لمساعدة محركات البحث؟",
          "o": [
            "رابط خريطة الموقع عبر Sitemap",
            "رقم الهاتف",
            "كلمة المرور",
            "ألوان التصميم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما التوجيه الذي يحدد الزاحف الذي تنطبق عليه القاعدة؟",
          "o": [
            "Allow",
            "User-agent",
            "Sitemap",
            "Host"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أين يوضع ملف robots.txt لموقع example.com؟",
          "o": [
            "example.com/robots.txt",
            "example.com/files/robots",
            "robots.example.com/txt",
            "example.com/robots.html"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل robots.txt وسيلة آمنة لحماية الملفات السرية؟",
          "o": [
            "نعم، أقوى وسيلة",
            "لا، لأنه ملف عام يقرؤه أي شخص",
            "نعم، يشفّر الملفات",
            "لا يهم"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يعني التوجيه Allow؟",
          "o": [
            "السماح بزيارة مسار محدد",
            "منع الفهرسة",
            "تشفير المحتوى",
            "حذف الصفحة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "كيف تمنع كل الزاحفين من مجلد admin؟",
          "o": [
            "User-agent: *  Disallow: /admin/",
            "Allow: /admin/",
            "Sitemap: /admin/",
            "noindex: /admin/"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يحذف robots.txt الصفحات المفهرسة مسبقاً من نتائج البحث؟",
          "o": [
            "نعم فوراً",
            "لا، هو يمنع الزيارة فقط",
            "نعم إذا كانت قديمة",
            "لا يؤثر على الزيارة إطلاقاً"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "03 منع الفهرسة (noindex)",
      "explanation": "<h3>متى تستخدم noindex؟</h3><p>لو صفحة مش عايزها تظهر في نتايج البحث (زي صفحة شكر أو نتائج بحث داخلية)، ضيف وسم <code>meta</code> بالقيمة <code>noindex</code>.</p><pre><code>&lt;meta name=\"robots\" content=\"noindex, follow\"&gt;</code></pre><div class=\"note\">⚠️ لازم الزاحف يقدر يزور الصفحة عشان يشوف noindex. لو منعتها في robots.txt، مش هيشوف الوسم أصلاً.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما وظيفة القيمة noindex؟",
          "o": [
            "منع الصفحة من الظهور في نتائج البحث",
            "منع تحميل الصور",
            "تشفير الصفحة",
            "تسريع الموقع"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أين يُكتب وسم noindex؟",
          "o": [
            "داخل قسم head من الصفحة",
            "داخل ملف CSS",
            "داخل alt الصور",
            "في نهاية robots.txt فقط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لماذا لا يُنصح بمنع الصفحة في robots.txt لإخفائها من البحث؟",
          "o": [
            "لأن الزاحف لن يرى وسم noindex",
            "لأن robots.txt يحذف الصفحة من الاستضافة",
            "لأنه يؤثر على الخطوط",
            "لأنه يسرّع الموقع"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي مما يلي يمنع الفهرسة على مستوى الاستجابة (HTTP)؟",
          "o": [
            "X-Robots-Tag: noindex",
            "Content-Type: text/html",
            "Cache-Control: public",
            "Accept-Language: ar"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي قيمة تمنع ظهور الصفحة في نتائج البحث؟",
          "o": [
            "index",
            "follow",
            "noindex",
            "nofollow"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "هل يمنع noindex الزوار من فتح الصفحة؟",
          "o": [
            "نعم",
            "لا، يمنع الفهرسة فقط",
            "نعم دائماً",
            "يمنع الصور فقط"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "كيف تمنع فهرسة ملف PDF؟",
          "o": [
            "داخل ملف CSS",
            "عبر ترويسة الاستجابة X-Robots-Tag",
            "داخل alt",
            "في الفوتر"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "متى تحتاج إلى noindex؟",
          "o": [
            "في الصفحة الرئيسية دائماً",
            "لصفحات الشكر ونتائج البحث الداخلي",
            "لكل المقالات",
            "للصور فقط"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث إذا وضعت noindex وحجبت الصفحة في robots.txt؟",
          "o": [
            "يُرفع الوسم بسرعة",
            "لن يرى الزاحف الوسم",
            "تُفهرس الصفحة فوراً",
            "تُحذف الاستضافة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "في أي جزء من الصفحة يُكتب وسم robots؟",
          "o": [
            "في head",
            "في body داخل صورة",
            "في robots.txt",
            "في ملف CSS"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "04 الرابط الأساسي (canonical)",
      "explanation": "<h3>ما هو canonical؟</h3><p>لو عندك نفس المحتوى على أكتر من رابط (مثلاً مع معاملات تتبع في الرابط)، الوسم <code>canonical</code> بيحدد الرابط الأساسي اللي تفضل تظهره محركات البحث.</p><pre><code>&lt;link rel=\"canonical\" href=\"https://example.com/shoes\"&gt;</code></pre><div class=\"tip\">💡 الرابط داخل canonical لازم يكون مطلق (يبدأ بـ https) وفي كل صفحة يشير لنفسه أو للنسخة الأصلية.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الغرض من وسم canonical؟",
          "o": [
            "تحديد الرابط الأساسي للصفحة المكررة",
            "تغيير لون الروابط",
            "إضافة صورة للصفحة",
            "تسريع تحميل الخطوط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أين يُوضع وسم canonical؟",
          "o": [
            "في قسم head",
            "في نهاية body فقط",
            "داخل كل صورة",
            "في ملف robots.txt"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لو ظهر نفس المحتوى على رابطين مختلفين، ماذا يساعد canonical على تجنبه؟",
          "o": [
            "المحتوى المكرر بين الروابط",
            "استخدام الألوان",
            "بطء الإنترنت",
            "أخطاء في الخط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي شكل من الروابط يُفضّل في canonical؟",
          "o": [
            "رابط نسبي مثل /shoes",
            "رابط مطلق كامل مثل https://example.com/shoes",
            "رقم الصفحة فقط",
            "اسم الملف بدون امتداد"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما قيمة rel في وسم canonical؟",
          "o": [
            "stylesheet",
            "canonical",
            "icon",
            "preload"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "كيف تتجنب المحتوى المكرر مع معاملات التتبع في الرابط؟",
          "o": [
            "تكرار المحتوى",
            "وضع canonical يشير إلى الرابط الأساسي",
            "حذف الصفحة",
            "تغيير اللون"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل يجب أن يشير canonical إلى صفحة صالحة ومفهرسة؟",
          "o": [
            "نعم",
            "لا، يصلح أي رابط",
            "لا يهم",
            "فقط للصور"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل canonical توجيه إجباري مثل 301؟",
          "o": [
            "نعم",
            "لا، هو تلميح للمحركات وليس توجيهاً",
            "نعم دائماً",
            "لا يوجد"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو أشارت كل الصفحات إلى الصفحة الرئيسية كـ canonical؟",
          "o": [
            "تُفهرس كل الصفحات بشكل ممتاز",
            "قد تُتجاهل صفحات مهمة",
            "تتحسن السرعة",
            "تتغير الألوان"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أين يُكتب وسم canonical؟",
          "o": [
            "في head",
            "في footer فقط",
            "في body داخل div",
            "في robots.txt"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "05 وسم العنوان (title)",
      "explanation": "<h3>أهمية وسم title</h3><p>وسم <code>title</code> هو عنوان الصفحة اللي بيظهر في تبويب المتصفح وفي نتايج البحث. لازم يكون فريد لكل صفحة وواضح ويصف المحتوى.</p><pre><code>&lt;title&gt;أحذية جلد رجالي - متجر سامي&lt;/title&gt;</code></pre><div class=\"note\">⚠️ العناوين الطويلة جداً بتتقطع في النتائج. حاول تخليه حوالي 50 إلى 60 حرف.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "أين يظهر وسم title؟",
          "o": [
            "داخل الصفحة فقط",
            "في تبويب المتصفح وفي نتائج البحث",
            "على الصور فقط",
            "في ملف robots.txt"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما المطلوب في عنوان الصفحة؟",
          "o": [
            "أن يكون طويلاً جداً",
            "أن يكون فريداً ويصف المحتوى",
            "أن يكون بالإنجليزية فقط",
            "أن يحتوي على الألوان"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "كم تقريباً الطول المناسب لعنوان الصفحة؟",
          "o": [
            "5 أحرف",
            "50 إلى 60 حرفاً تقريباً",
            "500 حرف",
            "حرف واحد"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أين يُكتب وسم title؟",
          "o": [
            "داخل body",
            "داخل head",
            "داخل footer",
            "داخل كل فقرة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل يجب أن يكون عنوان كل صفحة فريداً؟",
          "o": [
            "نعم",
            "لا، عنوان واحد للموقع كله",
            "لا يهم",
            "فقط الصفحة الرئيسية"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي وسم يحدد عنوان الصفحة؟",
          "o": [
            "h1",
            "title",
            "meta charset",
            "link"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "لماذا نضع الكلمة المفتاحية الأساسية في بداية العنوان؟",
          "o": [
            "لتزيين الصفحة",
            "لأنها أوضح للمستخدم والمحرك",
            "لتسريع الصفحة",
            "لأنها مطلوبة في CSS"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو تكرر العنوان في كل الصفحات؟",
          "o": [
            "يصعب تمييز الصفحات",
            "يتحسن الترتيب دائماً",
            "يزيد الزوار تلقائياً",
            "لا يحدث شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أين يظهر عنوان الصفحة للمستخدم؟",
          "o": [
            "في تبويب المتصفح",
            "في الفوتر",
            "في robots.txt",
            "داخل الصورة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يُستحب ترك العنوان فارغاً؟",
          "o": [
            "نعم",
            "لا، العنوان الفارغ يضر الصفحة",
            "نعم في الصفحة الرئيسية",
            "لا يهم"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "06 وصف الصفحة (meta description)",
      "explanation": "<h3>ما هو meta description؟</h3><p>وصف قصير للصفحة بيظهر تحت العنوان في نتايج البحث. مش عامل ترتيب مباشر، لكنه بيأثر على نسبة النقر.</p><pre><code>&lt;meta name=\"description\" content=\"اكتشف أحدث أحذية الجلد الرجالي بخصومات حتى 30%.\"&gt;</code></pre><div class=\"tip\">💡 اكتب وصفاً مختلفاً لكل صفحة، وخليه قريب من 150 إلى 160 حرفاً.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "أين يظهر meta description عادةً؟",
          "o": [
            "داخل المحتوى الرئيسي للصفحة",
            "تحت العنوان في نتائج البحث",
            "داخل الصور",
            "في شريط الأدوات"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل يُعد meta description عاملاً مباشراً في ترتيب الصفحة؟",
          "o": [
            "نعم، هو أهم عامل",
            "لا مباشرة، لكنه يؤثر على نسبة النقر",
            "نعم، وحده يحدد الترتيب",
            "لا يؤثر إطلاقاً"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الأفضل في وصف الصفحة؟",
          "o": [
            "نفس الوصف لكل الصفحات",
            "وصف فريد لكل صفحة",
            "وصف طوله 2000 حرف",
            "وصف بدون كلمات"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "الطول التقريبي المناسب للوصف؟",
          "o": [
            "حوالي 150 إلى 160 حرفاً",
            "حرف واحد",
            "أكثر من 1000 حرف",
            "كلمة واحدة فقط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يظهر الوصف في نتائج البحث؟",
          "o": [
            "نعم، غالباً تحت العنوان",
            "لا أبداً",
            "فقط في الصور",
            "فقط في robots.txt"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا ينتج عن وصف جذاب ومختصر؟",
          "o": [
            "نسبة نقر أعلى",
            "صفحة أبطأ",
            "عدد صور أكثر",
            "حذف الروابط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا نكتب في الوصف؟",
          "o": [
            "ملخصاً واضحاً للصفحة",
            "كلمات عشوائية",
            "رمز تعريف",
            "رابط الصورة فقط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يُستحب تكرار نفس الوصف في صفحات كثيرة؟",
          "o": [
            "نعم، لتوفير الوقت",
            "لا، الأفضل وصف فريد لكل صفحة",
            "نعم دائماً",
            "لا يهم"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أي وسم يحدد الوصف؟",
          "o": [
            "meta name=description",
            "link rel=icon",
            "script src",
            "img alt"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الذي يجب تجنبه في الوصف؟",
          "o": [
            "الوضوح",
            "الحشو وتكرار الكلمات بشكل مبالغ فيه",
            "الإيجاز",
            "الصدق"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "07 عنوان H1 واحد",
      "explanation": "<h3>لماذا H1 واحد؟</h3><p>وسم <code>h1</code> بيدل على الموضوع الرئيسي للصفحة. الأفضل يكون واحد فقط في كل صفحة، وبيفضل يحتوي على الكلمات المفتاحية المهمة بشكل طبيعي.</p><pre><code>&lt;h1&gt;دليل شراء الأحذية الجلدية&lt;/h1&gt;\n&lt;h2&gt;أنواع الجلد&lt;/h2&gt;</code></pre><div class=\"note\">⚠️ لا تستخدم h1 لتكبير الخط في التصميم فقط، استخدم CSS لذلك.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "كم عدد وسوم h1 المثالي في الصفحة؟",
          "o": [
            "لا يوجد",
            "واحد فقط",
            "عشرة",
            "كل فقرة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يمثل وسم h1؟",
          "o": [
            "الموضوع الرئيسي للصفحة",
            "تفاصيل الفوتر",
            "رابط التواصل",
            "أيقونة التطبيق"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الخطأ في استخدام h1 لتكبير الخط؟",
          "o": [
            "لا يوجد خطأ",
            "يربك بنية الصفحة الدلالية، والأفضل CSS",
            "يجعل الصفحة لا تفتح",
            "يمنع الصور"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يجب أن يحتوي h1؟",
          "o": [
            "عنوان الموضوع الرئيسي بشكل واضح",
            "رقم الهاتف",
            "ألوان الموقع",
            "اسم المطور"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الأداة التي تُستخدم لتكبير الخط بصرياً دون تغيير البنية؟",
          "o": [
            "h1 فقط",
            "CSS",
            "alt",
            "sitemap"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يصف عنوان h2 عادةً؟",
          "o": [
            "قسماً فرعياً داخل الموضوع الرئيسي",
            "الفوتر",
            "الصورة",
            "الروابط الخارجية"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يجب أن تكون العناوين متناسقة مع المحتوى؟",
          "o": [
            "نعم",
            "لا، أي عنوان يكفي",
            "لا، لا تأثير لها",
            "فقط للصور"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يفيد h1 قارئ الشاشة؟",
          "o": [
            "معرفة الموضوع الرئيسي للصفحة",
            "تشغيل الفيديو",
            "تغيير الخلفية",
            "إخفاء الروابط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل تُعد الصفحة بلا h1 خطأً؟",
          "o": [
            "نعم دائماً",
            "ليس خطأً قاتلاً، لكن يُنصح بوجوده",
            "لا تعمل إطلاقاً",
            "لا يهم"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما أفضل محتوى لعنوان h1؟",
          "o": [
            "عنوان وصفي يحتوي الموضوع الرئيسي",
            "كلمة واحدة عامة",
            "رقم فقط",
            "اسم المطور"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "08 ترتيب العناوين H1 > H2 > H3",
      "explanation": "<h3>البنية الهرمية</h3><p>العناوين بترتب المحتوى زي شجرة: H1 للعنوان الرئيسي، وH2 للأقسام، وH3 للتفاصيل داخل كل قسم. الأفضل ما تتخطاش مستوى (مثلاً من H1 مباشرة لـ H3).</p><pre><code>&lt;h1&gt;الدليل الكامل&lt;/h1&gt;\n&lt;h2&gt;القسم الأول&lt;/h2&gt;\n&lt;h3&gt;تفصيلة فرعية&lt;/h3&gt;</code></pre><div class=\"tip\">💡 اختار مستوى العنوان حسب معناه في المحتوى، مش حسب حجمه في الشكل.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الترتيب الصحيح للعناوين في الصفحة؟",
          "o": [
            "H3 ثم H1 ثم H2",
            "H1 ثم H2 ثم H3",
            "H2 ثم H3 ثم H1",
            "الترتيب لا يهم"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو تخطيت مستوى العنوان؟",
          "o": [
            "تتحسن الصفحة دائماً",
            "تُربك البنية الهرمية للمحتوى",
            "تسرع الموقع",
            "يختفي المحتوى"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "لماذا نختار العنوان حسب المعنى وليس الحجم؟",
          "o": [
            "لأن البنية تُفهم من المحركات وقارئات الشاشة",
            "لأن الحجم لا يظهر في المتصفح",
            "لأن H3 أهم من H1",
            "لأنها أسماء ملفات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "إذا أردت تغيير حجم عنوان من غير تغيير معناه، ماذا تستخدم؟",
          "o": [
            "مستوى عنوان أعلى",
            "CSS",
            "alt",
            "sitemap"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث إذا وضعت H4 قبل H2؟",
          "o": [
            "يضعف ترتيب المحتوى",
            "يتحسن الأداء",
            "تختفي الصفحة",
            "يتغير اللون"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لماذا لا تُستخدم العناوين للتنسيق البصري فقط؟",
          "o": [
            "لأنها تؤثر على المعنى والبنية",
            "لأنها ممنوعة",
            "لأنها بطيئة",
            "لأنها مخصصة للصور"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يعتمد قارئ الشاشة على ترتيب العناوين؟",
          "o": [
            "نعم، لأنه يعتمد على البنية",
            "لا",
            "فقط على الموبايل",
            "لا يتأثر"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الوسم المناسب لقسم فرعي داخل قسم H2؟",
          "o": [
            "H3",
            "H6",
            "H1",
            "H5 دائماً"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يجب أن تُرتَّب العناوين منطقياً من الأعلى إلى الأسفل؟",
          "o": [
            "نعم",
            "لا",
            "فقط في الفوتر",
            "لا يهم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يعني تخطي المستويات؟",
          "o": [
            "الانتقال من H1 إلى H3 مباشرة",
            "حذف الصفحة",
            "تكرار الروابط",
            "تغيير الخط"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "09 النص البديل للصور (alt)",
      "explanation": "<h3>وسم alt</h3><p>النص البديل بيوصف الصورة لقارئات الشاشة ولمحركات البحث، وبيظهر لو الصورة ماتحمّلتش.</p><pre><code>&lt;img src=\"shoe.jpg\" alt=\"حذاء جلد بني للرجال من الأمام\"&gt;\n&lt;img src=\"divider.png\" alt=\"\"&gt;  &lt;!-- زخرفية --&gt;</code></pre><div class=\"note\">⚠️ ما تكتبش \"صورة\" أو اسم الملف فقط. اوصف المحتوى الفعلي. والصور الزخرفية تاخد alt فاضي.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما وظيفة النص البديل alt؟",
          "o": [
            "تزيين الصورة",
            "وصف الصورة لقارئات الشاشة ومحركات البحث",
            "تغيير حجم الصورة",
            "ضغط الصورة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا نكتب في alt للصورة الزخرفية؟",
          "o": [
            "كلمة صورة",
            "اسم الملف",
            "نص فاضي alt=\"\"",
            "الكلمات المفتاحية كلها"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ما الخطأ في كتابة alt=\"صورة\"؟",
          "o": [
            "لا يوجد خطأ",
            "لا يوصف محتوى الصورة",
            "يكسر الصفحة",
            "يبطئها"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "متى يظهر النص البديل للمستخدم؟",
          "o": [
            "دائماً فوق الصورة",
            "عندما لا تتحمّل الصورة",
            "عند الضغط عليها فقط",
            "عند تكبير الشاشة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يعرض المتصفح إذا فشل تحميل الصورة؟",
          "o": [
            "نص alt",
            "صفحة بيضاء",
            "رسالة خطأ للمستخدم فقط",
            "لا شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي صورة يناسبها alt فارغ؟",
          "o": [
            "صورة منتج",
            "صورة زخرفية لا تضيف معنى",
            "صورة الشعار الرئيسي",
            "صورة الفيديو"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل نكتب كلمة 'صورة' في alt؟",
          "o": [
            "نعم دائماً",
            "لا، لأنها لا تضيف معنى",
            "نعم للمحركات",
            "نعم للقارئ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل تفهم محركات البحث الصورة بدون alt؟",
          "o": [
            "لا تفهم معناها بوضوح",
            "تفهمها دائماً",
            "لا تهتم",
            "تحذفها"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي نص alt أفضل؟",
          "o": [
            "مدخل محطة القطار الرئيسية",
            "img1",
            "صورة",
            "image.jpg"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "كيف يستفيد مستخدم يقرأ الصفحة بالصوت من alt؟",
          "o": [
            "يسمع وصف الصورة",
            "تتغير الألوان",
            "تُخفى الصورة",
            "لا يستفيد"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "10 البيانات المنظمة (Schema)",
      "explanation": "<h3>ما هي البيانات المنظمة؟</h3><p>بيانات بتوصف محتوى الصفحة بصيغة مفهومة للآلة (غالباً JSON-LD من schema.org)، زي مقال أو منتج أو سؤال شائع. ممكن تظهر كنتائج غنية في البحث.</p><pre><code>&lt;script type=\"application/ld+json\"&gt;\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Article\",\n  \"headline\": \"دليل الأحذية\"\n}\n&lt;/script&gt;</code></pre><div class=\"tip\">💡 اختبر البيانات باستخدام أداة Rich Results Test من جوجل قبل النشر.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما هي البيانات المنظمة؟",
          "o": [
            "تنسيق للألوان",
            "بيانات تصف المحتوى بصيغة مفهومة للآلة",
            "ملف صور",
            "نوع خط"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الصيغة الأكثر استخداماً في كتابة Schema؟",
          "o": [
            "JSON-LD",
            "PNG",
            "CSS",
            "MP3"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الأداة التي تختبر البيانات المنظمة؟",
          "o": [
            "Rich Results Test",
            "Photoshop",
            "Notepad",
            "Calculator"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا قد تحقق البيانات المنظمة؟",
          "o": [
            "نتائج غنية في البحث",
            "تغيير لون الموقع",
            "منع الزوار",
            "حذف الصفحة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما فائدة البيانات المنظمة لمحركات البحث؟",
          "o": [
            "تساعدها على فهم المحتوى بدقة",
            "تغيّر الخط",
            "تضغط الصور",
            "تحذف الصفحات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي نوع Schema يناسب المقال؟",
          "o": [
            "Article",
            "Button",
            "Image",
            "Font"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل تضمن البيانات المنظمة ظهور نتيجة غنية؟",
          "o": [
            "نعم",
            "لا، لكنها تزيد الفرصة",
            "نعم دائماً",
            "لا تأثير لها"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أين يُكتب JSON-LD؟",
          "o": [
            "داخل script من نوع application/ld+json",
            "داخل alt",
            "داخل robots.txt",
            "داخل CSS فقط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يجب أن تطابق بيانات Schema؟",
          "o": [
            "المحتوى الظاهر للمستخدم",
            "بيانات وهمية",
            "أسماء الملفات",
            "ألوان الصفحة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الأداة المناسبة لاختبار صحة Schema؟",
          "o": [
            "Rich Results Test",
            "Paint",
            "Calculator",
            "Word"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "11 الربط الداخلي (Internal Linking)",
      "explanation": "<h3>لماذا الروابط الداخلية؟</h3><p>الروابط بين صفحات موقعك بتساعد الزاحف يكتشف صفحات جديدة، وبتوزع الأهمية بين الصفحات. الأفضل تكون وصفية.</p><pre><code>&lt;a href=\"/shoes/leather\"&gt;أحذية الجلد الرجالي&lt;/a&gt;\n&lt;!-- أفضل من: &lt;a href=\"/page2\"&gt;اضغط هنا&lt;/a&gt; --&gt;</code></pre><div class=\"tip\">💡 النص داخل الرابط (Anchor Text) يوضح للزاحف محتوى الصفحة اللي بيفتحها.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما فائدة الروابط الداخلية؟",
          "o": [
            "تغيير لون الصفحة",
            "مساعدة الزاحف على اكتشاف الصفحات وتوزيع الأهمية",
            "تشفير الموقع",
            "تكبير الصور"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أي نص رابط أفضل؟",
          "o": [
            "اضغط هنا",
            "هنا",
            "أحذية الجلد الرجالي",
            "رابط"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا يُسمى النص الذي يظهر داخل الرابط؟",
          "o": [
            "Anchor Text",
            "Alt Text",
            "Meta Tag",
            "Header"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الخطأ في الروابط الداخلية؟",
          "o": [
            "أن تكون وصفية",
            "أن تكون بعيدة عن المحتوى المرتبط",
            "أن تشير لصفحات مهمة",
            "أن تكون بسيطة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الذي يساعد الزاحف على اكتشاف الصفحات؟",
          "o": [
            "الروابط الداخلية الجيدة",
            "الألوان",
            "الخطوط",
            "أسماء الملفات فقط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أين تكون الروابط الداخلية أكثر فائدة؟",
          "o": [
            "داخل المحتوى حيث تكون مفيدة",
            "في الفوتر فقط",
            "لا نستخدمها",
            "في الصور فقط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني الصفحة اليتيمة (Orphan)؟",
          "o": [
            "صفحة لا يوجد إليها أي رابط داخلي",
            "صفحة كبيرة",
            "صفحة بلا صور",
            "صفحة للمستخدمين الجدد"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي نص رابط أفضل للمستخدم؟",
          "o": [
            "رابط يصف الوجهة بوضوح",
            "اضغط هنا",
            "هنا",
            "رابط فارغ"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الأثر الإيجابي للروابط الداخلية؟",
          "o": [
            "توزيع الأهمية بين الصفحات",
            "تغيير الخط",
            "تسريع الكاميرا",
            "منع الفهرسة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل نكرر نفس نص الرابط لوجهات مختلفة؟",
          "o": [
            "نعم دائماً",
            "لا، يجب أن يعكس كل نص وجهته",
            "نعم للتوفير",
            "لا يهم"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "12 الروابط المكسورة",
      "explanation": "<h3>ما هي الروابط المكسورة؟</h3><p>روابط بتشير لصفحات مش موجودة وبترجع خطأ 404. بتضيّع الزوار وبتضعف استكشاف الموقع.</p><pre><code>&lt;!-- رابط مكسور --&gt;\n&lt;a href=\"/old-page\"&gt;صفحة قديمة&lt;/a&gt;\n\n&lt;!-- الحل: إعادة توجيه 301 للصفحة الجديدة --&gt;</code></pre><div class=\"note\">⚠️ لو غيّرت رابط صفحة، اعمل إعادة توجيه 301 للرابط الجديد عشان تحافظ على الأهمية المتراكمة.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الرمز الذي يرجعه الخادم للصفحة غير الموجودة؟",
          "o": [
            "200",
            "301",
            "404",
            "500"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ما الحل الأفضل لرابط صفحة تم نقلها؟",
          "o": [
            "حذف الرابط",
            "إعادة توجيه 301 للصفحة الجديدة",
            "تغيير لون الرابط",
            "إضافة alt"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "لماذا تضر الروابط المكسورة؟",
          "o": [
            "تضيّع الزوار وتعوق استكشاف الموقع",
            "تزيد سرعة الموقع",
            "تغيّر الخط",
            "تمنع الصور"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الأداة المناسبة لاكتشاف الروابط المكسورة؟",
          "o": [
            "Search Console أو أدوات الفحص",
            "Paint",
            "Calculator",
            "Notepad فقط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يظهر عادةً عند الضغط على رابط مكسور؟",
          "o": [
            "خطأ 404",
            "صفحة جديدة",
            "إغلاق المتصفح",
            "ظهور الصورة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي رمز يدل على إعادة توجيه دائمة؟",
          "o": [
            "301",
            "404",
            "500",
            "200"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل تؤثر الروابط الخارجية المكسورة؟",
          "o": [
            "نعم، تؤثر على تجربة المستخدم",
            "لا أبداً",
            "تؤثر على الصور فقط",
            "تسرّع الموقع"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يعني الرمز 500؟",
          "o": [
            "خطأ في الخادم",
            "صفحة غير موجودة",
            "تحويل دائم",
            "نجاح"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل نترك الروابط المكسورة لتصحيحها لاحقاً؟",
          "o": [
            "لا، الأفضل تصحيحها بسرعة",
            "نعم دائماً",
            "نعم لأنها لا تؤثر",
            "لا يهم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل مع صفحة حُذفت نهائياً ولها بديل؟",
          "o": [
            "إعادة توجيه 301 إلى البديل",
            "تركها تنكسر",
            "حذف الموقع",
            "تغيير الخط"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "13 الروابط الوصفية (Slugs)",
      "explanation": "<h3>ما هو الـ Slug؟</h3><p>هو الجزء الأخير من الرابط اللي بيوصف الصفحة. الأفضل يكون قصير، وصفي، بحروف صغيرة، والكلمات مفصولة بشرطة.</p><pre><code>✅ example.com/leather-shoes-men\n❌ example.com/page?id=4587&amp;cat=12</code></pre><div class=\"tip\">💡 استخدم الشرطة - بين الكلمات، ولا تستخدم المسافات أو الشرطة السفلية _ في الغالب.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "أي رابط أفضل لمحركات البحث؟",
          "o": [
            "example.com/p?id=99",
            "example.com/leather-shoes",
            "example.com/x9z_k2",
            "example.com/page123456"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الفاصل المفضل بين الكلمات في الـ Slug؟",
          "o": [
            "المسافة",
            "الشرطة -",
            "الشرطة السفلية _",
            "لا يوجد فاصل"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا نتجنب في الـ Slug؟",
          "o": [
            "الكلمات الوصفية",
            "معرّفات وأرقام لا معنى لها",
            "الحروف الصغيرة",
            "الاختصار"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الميزة الأساسية للرابط الوصفي؟",
          "o": [
            "يوضح محتوى الصفحة للزوار والمحركات",
            "يغيّر لون الصفحة",
            "يسرّع الصور",
            "يمنع الفهرسة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي صيغة مفضلة لحروف الرابط؟",
          "o": [
            "صغيرة",
            "كبيرة دائماً",
            "مختلطة",
            "رموز"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا نستخدم للفصل بين الكلمات في الرابط؟",
          "o": [
            "الشرطة -",
            "المسافة",
            "الفاصلة ،",
            "النقطة ."
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الذي يضعف الرابط؟",
          "o": [
            "الكلمات المكررة بلا معنى",
            "الكلمات الوصفية",
            "الاختصار المعقول",
            "اللغة الواضحة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يجب تغيير الرابط بعد النشر بكثرة؟",
          "o": [
            "لا، الثبات مهم",
            "نعم كل أسبوع",
            "نعم كل يوم",
            "لا يهم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل إذا غيّرت رابط صفحة مفهرسة؟",
          "o": [
            "تُنشئ إعادة توجيه 301",
            "تحذفها",
            "تعطلها",
            "لا تفعل شيئاً"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي رابط أنسب لصفحة أحذية رجالية؟",
          "o": [
            "/mens-leather-shoes",
            "/p=123",
            "/a_b_c",
            "/xyz987"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "14 تحسين الصور",
      "explanation": "<h3>لماذا نحسّن الصور؟</h3><p>الصور الكبيرة بتبطّئ الصفحة وبتأثر على تجربة المستخدم وعلى مؤشرات السرعة. الحل: ضغط الصور، واستخدام صيغ حديثة زي WebP أو AVIF، وتحميلها بشكل كسول (Lazy Loading).</p><pre><code>&lt;img src=\"hero.webp\" width=\"1200\" height=\"630\"\n     alt=\"وصف الصورة\" loading=\"lazy\"&gt;</code></pre><div class=\"tip\">💡 حدد <code>width</code> و<code>height</code> عشان المتصفح يحجز المساحة ويمنع القفز أثناء التحميل.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الصيغة الحديثة المفضلة لضغط الصور؟",
          "o": [
            "WebP",
            "TXT",
            "DOC",
            "EXE"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يفعل loading=\"lazy\"؟",
          "o": [
            "يحمّل الصورة عند الاقتراب منها فقط",
            "يمنع عرض الصورة",
            "يغيّر حجمها",
            "يحذفها"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لماذا نحدد width و height للصورة؟",
          "o": [
            "لتقليل القفز البصري أثناء التحميل",
            "لتغيير الألوان",
            "لمنع الروابط",
            "لزيادة الصوت"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما أثر الصور الكبيرة على الموقع؟",
          "o": [
            "تبطئ تحميل الصفحة",
            "تحسن السرعة",
            "تمنع الخط",
            "تغيّر العنوان"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي صيغة حديثة لضغط الصور؟",
          "o": [
            "AVIF",
            "MP3",
            "PDF",
            "DOCX"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يعني loading=\"lazy\"؟",
          "o": [
            "التحميل المؤجل عند الاقتراب من الصورة",
            "حذف الصورة",
            "تحميل فوري دائماً",
            "تشفير الصورة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لماذا نضغط الصور؟",
          "o": [
            "لتقليل حجم الصفحة وتسريعها",
            "لتغيير اللون",
            "لتقليل الروابط",
            "لزيادة الخطوط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما أثر تحديد أبعاد الصورة؟",
          "o": [
            "منع القفز البصري أثناء التحميل",
            "زيادة الصوت",
            "تغيير الرابط",
            "حذف alt"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الحجم المناسب للصورة؟",
          "o": [
            "حجم مناسب لعرضها الفعلي",
            "أكبر من الشاشة بعشر مرات",
            "بدقة بكسل واحد",
            "لا يهم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل تحتاج الصور المخفية إلى تحميل؟",
          "o": [
            "لا، إذا كانت غير ظاهرة",
            "نعم دائماً",
            "نعم لكل الصفحات",
            "لا تُحمَّل أبداً"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "15 مؤشرات Core Web Vitals",
      "explanation": "<h3>ما هي Core Web Vitals؟</h3><p>ثلاث مؤشرات بتقيس تجربة المستخدم الحقيقية:</p><ul><li><strong>LCP</strong>: وقت ظهور أكبر عنصر في الصفحة، والمثالي أقل من 2.5 ثانية.</li><li><strong>INP</strong>: سرعة استجابة الصفحة لتفاعل المستخدم، والمثالي أقل من 200 مللي ثانية.</li><li><strong>CLS</strong>: مدى تحرك العناصر أثناء التحميل، والمثالي أقل من 0.1.</li></ul><div class=\"note\">⚠️ INP حل محل FID كمؤشر رسمي للتفاعل منذ 2024.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الذي يقيسه LCP؟",
          "o": [
            "سرعة ظهور أكبر عنصر في الصفحة",
            "عدد الصور",
            "طول الفقرات",
            "عدد الروابط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الحد المثالي لـ LCP تقريباً؟",
          "o": [
            "أقل من 2.5 ثانية",
            "أكثر من 10 ثواني",
            "أقل من 0.1 ثانية",
            "لا يهم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يقيس CLS؟",
          "o": [
            "مدى ثبات العناصر أثناء التحميل",
            "سرعة الإنترنت",
            "عدد الألوان",
            "حجم الخط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما المؤشر الذي حل محل FID؟",
          "o": [
            "INP",
            "CLS",
            "LCP",
            "TTFB فقط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الذي يقيسه INP؟",
          "o": [
            "استجابة الصفحة لتفاعل المستخدم",
            "نوع الخط",
            "حجم الصورة",
            "عدد الروابط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الحد الجيد لمؤشر CLS؟",
          "o": [
            "أقل من 0.1",
            "أكثر من 1",
            "أقل من 2.5 ثانية",
            "لا يوجد حد"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما أحد أسباب ارتفاع LCP؟",
          "o": [
            "صورة كبيرة بطيئة التحميل",
            "عدد الألوان",
            "الخط الصغير",
            "الروابط القصيرة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي تحسين يقلل CLS؟",
          "o": [
            "تحديد أبعاد الصور والإعلانات",
            "زيادة الخطوط",
            "تغيير الأسماء",
            "حذف الفيديو"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الأداة المناسبة لقياس هذه المؤشرات؟",
          "o": [
            "PageSpeed Insights",
            "Notepad",
            "Excel فقط",
            "Paint"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل تعتمد هذه المؤشرات على تجربة حقيقية؟",
          "o": [
            "نعم، تعتمد على بيانات المستخدمين",
            "لا، تقيس الألوان",
            "لا علاقة لها بالمستخدم",
            "تقيس عدد الكلمات"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "16 التوافق مع الموبايل",
      "explanation": "<h3>لماذا الموبايل مهم؟</h3><p>جوجل بتفهرس النسخة الموبايل من الموقع أولاً (Mobile-First Indexing). لازم التصميم يكون متجاوب وقابل للقراءة والنقر على الشاشات الصغيرة.</p><pre><code>&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"&gt;</code></pre><div class=\"tip\">💡 اختبر الصفحة بأداة Mobile-Friendly Test، وتأكد إن الأزرار مسافتها كافية للنقر.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الذي تفهرسه جوجل أولاً؟",
          "o": [
            "النسخة الكمبيوتر فقط",
            "النسخة الموبايل",
            "الصور فقط",
            "ملف robots"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الوسم الضروري للتجاوب على الموبايل؟",
          "o": [
            "viewport",
            "canonical",
            "noindex",
            "alt"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما التصميم الذي يُنصح به؟",
          "o": [
            "ثابت بعرض محدد",
            "متجاوب يتكيف مع حجم الشاشة",
            "بدون نص",
            "بالفلاش"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الأداة المناسبة لاختبار التوافق مع الموبايل؟",
          "o": [
            "Mobile-Friendly Test",
            "Paint",
            "Excel",
            "Word"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يضبط وسم viewport؟",
          "o": [
            "عرض الصفحة بحسب الشاشة",
            "لون شريط الحالة",
            "الخط الافتراضي",
            "الروابط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما مشكلة الأزرار الصغيرة جداً على الموبايل؟",
          "o": [
            "يصعب النقر عليها",
            "تسرّع الموقع",
            "تحمي البيانات",
            "تغيّر الخط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الصفة الأهم في تصميم الموبايل؟",
          "o": [
            "التجاوب مع حجم الشاشة",
            "الثبات على عرض واحد",
            "الألوان فقط",
            "استخدام الفلاش"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما النسخة التي تفهرسها جوجل أولاً؟",
          "o": [
            "نسخة الموبايل",
            "نسخة الكمبيوتر فقط",
            "الفيديو فقط",
            "الصور فقط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يُفضّل تطابق المحتوى بين الموبايل والكمبيوتر؟",
          "o": [
            "نعم، ويُفضّل ذلك",
            "لا، المحتوى مختلف دائماً",
            "لا يهم",
            "فقط في الفوتر"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الذي يضر تجربة الموبايل؟",
          "o": [
            "نوافذ منبثقة تغطي المحتوى بالكامل",
            "التصميم المتجاوب",
            "الخط الواضح",
            "القوائم المختصرة"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "17 بروتوكول HTTPS",
      "explanation": "<h3>لماذا HTTPS؟</h3><p>بيشفّر الاتصال بين المستخدم والموقع، ويحمي البيانات من التعديل والتنصت. جوجل بتعتبره عامل بسيط في الترتيب، والمتصفحات بتحذّر من المواقع غير الآمنة.</p><pre><code>https://example.com   ✅ آمن\nhttp://example.com    ⚠️ غير آمن</code></pre><div class=\"note\">⚠️ بعد تفعيل HTTPS، اعمل إعادة توجيه 301 من HTTP للنسخة الآمنة عشان ما يحصلش محتوى مكرر.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ماذا يفعل HTTPS؟",
          "o": [
            "يشفّر الاتصال ويحمي البيانات",
            "يغيّر الألوان",
            "يضغط الصور",
            "يحذف الروابط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يجب أن تفعل بعد تفعيل HTTPS؟",
          "o": [
            "تحذف كل الصفحات",
            "تعمل إعادة توجيه 301 من HTTP إلى HTTPS",
            "تغيّر اسم الموقع",
            "تمنع الزوار"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعرض المتصفحات للمواقع غير الآمنة؟",
          "o": [
            "تحذيراً",
            "صفحة أسرع",
            "ألواناً جديدة",
            "صوتاً"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل HTTPS عامل مباشر قوي في الترتيب؟",
          "o": [
            "نعم، هو أقوى عامل",
            "لا، لكنه عامل بسيط مهم",
            "نعم، وحده يحدد الترتيب",
            "لا يهم أبداً"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني أيقونة القفل في شريط العنوان؟",
          "o": [
            "اتصال آمن",
            "موقع مكسور",
            "صفحة مؤقتة",
            "بطء في الشبكة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يجب تحويل HTTP إلى HTTPS بعد الترقية؟",
          "o": [
            "نعم، عبر إعادة توجيه 301",
            "لا، يبقى كما هو",
            "نعم، بحذف الموقع",
            "لا يهم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما المنفذ الافتراضي لـ HTTPS؟",
          "o": [
            "443",
            "80",
            "21",
            "3306"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الذي يحميه HTTPS؟",
          "o": [
            "سرية البيانات وسلامتها أثناء النقل",
            "الصور من الحذف",
            "الخط من التغيير",
            "ترتيب الصفحات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا قد تعرض المتصفحات للموقع غير الآمن؟",
          "o": [
            "تحذيراً للمستخدم",
            "تحسيناً في الألوان",
            "صوتاً",
            "إشعاراً بالعروض"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الاسم الكامل لبروتوكول HTTPS؟",
          "o": [
            "HyperText Transfer Protocol Secure",
            "High Text Machine Protocol",
            "Hyper Transfer Safe",
            "Home Text Protocol"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "18 صورة المشاركة (og:image)",
      "explanation": "<h3>ما هي Open Graph؟</h3><p>وسوم بتحدد شكل الصفحة لما تتشارك على فيسبوك أو واتساب أو لينكد إن: العنوان والوصف والصورة.</p><pre><code>&lt;meta property=\"og:title\" content=\"دليل الأحذية\"&gt;\n&lt;meta property=\"og:description\" content=\"أفضل أنواع الجلد\"&gt;\n&lt;meta property=\"og:image\" content=\"https://example.com/cover.jpg\"&gt;</code></pre><div class=\"tip\">💡 المقاس المناسب لصورة og:image تقريباً 1200×630 بكسل.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما وظيفة og:image؟",
          "o": [
            "تحديد صورة معاينة الرابط عند المشاركة",
            "تغيير لون الصفحة",
            "ضغط الفيديو",
            "حذف الصور"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما المقاس المناسب تقريباً لصورة og:image؟",
          "o": [
            "1200×630 بكسل",
            "10×10 بكسل",
            "5000×5000 بكسل",
            "بدون أبعاد"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما هو معيار Open Graph؟",
          "o": [
            "وسوم meta لتحديد معاينة الرابط",
            "نوع خط",
            "لغة برمجة",
            "قاعدة بيانات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي وسم يحدد عنوان المعاينة عند المشاركة؟",
          "o": [
            "og:title",
            "alt",
            "canonical",
            "robots"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما وظيفة og:description؟",
          "o": [
            "وصف يظهر عند مشاركة الرابط",
            "لون الزر",
            "حجم الخط",
            "اسم الملف"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي وسم يحدد صورة المشاركة؟",
          "o": [
            "og:image",
            "og:font",
            "og:color",
            "og:file"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يؤثر og:image على الترتيب في البحث بشكل مباشر؟",
          "o": [
            "لا تأثير مباشر، لكنه يؤثر على النقر والمشاركة",
            "نعم دائماً",
            "نعم، هو أهم عامل",
            "لا يظهر أبداً"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي خاصية في Open Graph تحدد اسم الموقع؟",
          "o": [
            "og:site_name",
            "og:color",
            "og:sound",
            "og:width"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث إذا غاب og:image؟",
          "o": [
            "قد تظهر معاينة بدون صورة",
            "تتوقف الصفحة",
            "يُحذف الرابط",
            "يختفي الموقع"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الأداة المناسبة لاختبار معاينة المشاركة؟",
          "o": [
            "Facebook Sharing Debugger",
            "Calculator",
            "Paint",
            "Notepad"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "19 أخطاء الكونسول (Console)",
      "explanation": "<h3>لماذا نهتم بالكونسول؟</h3><p>أخطاء JavaScript في الكونسول ممكن تمنع تحميل محتوى أو تعطّل الصفحة، وده بيأثر على ما يشوفه الزاحف والمستخدم. افتح DevTools (F12) وراجع تبويب Console.</p><pre><code>// خطأ شائع\nUncaught ReferenceError: x is not defined</code></pre><div class=\"note\">⚠️ ما تتجاهلش الأخطاء الحمراء، لأن بعضها بيمنع عرض أجزاء من المحتوى.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "أين نراجع أخطاء JavaScript؟",
          "o": [
            "تبويب Console في DevTools",
            "ملف robots.txt",
            "الصورة alt",
            "رابط canonical"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الاختصار لفتح أدوات المطور غالباً؟",
          "o": [
            "F12",
            "F1 فقط",
            "Ctrl+Z",
            "Esc"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لماذا تؤثر أخطاء JavaScript على السيو؟",
          "o": [
            "قد تمنع عرض المحتوى للزاحف والمستخدم",
            "تغيّر لون الخط",
            "تزيد عدد الروابط",
            "تحذف الصور"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "كيف نتعامل مع الخطأ الأحمر في الكونسول؟",
          "o": [
            "نتجاهله دائماً",
            "نراجعه ونصلحه",
            "نحذف المتصفح",
            "نغيّر الخط"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يعني الخطأ Uncaught؟",
          "o": [
            "خطأ لم يُعالَج",
            "نجاح العملية",
            "تحميل ناجح",
            "تحديث الصفحة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أين تبحث عن أخطاء الشبكة؟",
          "o": [
            "تبويب Network",
            "تبويب Colors",
            "ملف CSS",
            "robots.txt"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل قد تعطّل الأخطاء بعض الميزات في الصفحة؟",
          "o": [
            "نعم، وقد تفعل ذلك",
            "لا أبداً",
            "تزيد السرعة",
            "تغيّر اللون"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل بعد اكتشاف الخطأ؟",
          "o": [
            "تتتبع سببه وتصلحه",
            "تتجاهله",
            "تحذف المتصفح",
            "تغيّر الخط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل يرى Googlebot محتوى الصفحة بعد تنفيذ JavaScript؟",
          "o": [
            "نعم، إذا كان التنفيذ سليماً",
            "لا يرى JavaScript أبداً",
            "نعم دائماً حتى مع الأخطاء",
            "لا يهم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما اسم الخطأ الشائع عند استخدام متغير غير معرّف؟",
          "o": [
            "ReferenceError",
            "HelloWorld",
            "font-size",
            "robots"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "20 ملف llms.txt",
      "explanation": "<h3>ما هو llms.txt؟</h3><p>ملف Markdown في جذر الموقع بيلخّص أهم صفحات الموقع لنماذج الذكاء الاصطناعي. هو معيار مقترح وغير مدعوم رسمياً من محركات البحث الكبرى حتى الآن.</p><pre><code># اسم الموقع\n&gt; وصف مختصر للموقع\n\n## الصفحات المهمة\n- [الدليل](https://example.com/guide): شرح شامل</code></pre><div class=\"note\">⚠️ لا تعتمد عليه كبديل لـ robots.txt أو sitemap. ممكن يكون مفيداً كإضافة فقط.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "أين يوضع ملف llms.txt؟",
          "o": [
            "في جذر الموقع",
            "داخل مجلد الصور",
            "داخل ملف CSS",
            "في الفوتر"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الصيغة المقترحة لملف llms.txt؟",
          "o": [
            "Markdown",
            "PDF فقط",
            "صورة PNG",
            "فيديو"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل llms.txt معيار رسمي مدعوم من جوجل حتى الآن؟",
          "o": [
            "نعم، وهو إلزامي",
            "لا، هو مقترح غير رسمي",
            "نعم، وهو يحدد الترتيب",
            "لا يوجد مثل هذا الملف"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل يُغني llms.txt عن robots.txt أو sitemap؟",
          "o": [
            "نعم تماماً",
            "لا، لا يغني عنهما",
            "نعم، إذا كان كبيراً",
            "لا علاقة له بالموقع"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الهدف من ملف llms.txt؟",
          "o": [
            "تلخيص الموقع لنماذج الذكاء الاصطناعي",
            "تغيير الخط",
            "منع الزوار",
            "ضغط الصور"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الرمز الذي يُكتب قبل العنوان في Markdown؟",
          "o": [
            "# ",
            "## ",
            "> ",
            "- "
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل llms.txt بديل عن sitemap؟",
          "o": [
            "لا، لا يغني عنه",
            "نعم",
            "أحياناً",
            "فقط للمتاجر"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا نكتب في سطر الاقتباس داخل llms.txt؟",
          "o": [
            "وصفاً مختصراً للموقع",
            "كلمة المرور",
            "أسماء الملفات",
            "الألوان"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "هل llms.txt معيار رسمي حالياً؟",
          "o": [
            "لا، هو مقترح غير رسمي",
            "نعم، وهو موحد",
            "نعم، ومفروض على كل المواقع",
            "لا يهم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "بأي صيغة يُكتب هذا الملف؟",
          "o": [
            "Markdown",
            "PSD",
            "MP4",
            "ZIP"
          ],
          "a": 0
        }
      ]
    }
  ]
};
COURSES.seo.levels.forEach(l=>{l.altQuestions=l.questions;});

// ===== مسار صناعة التطبيقات (Python) =====
COURSES.python = {
  "id": "python",
  "name": "Python",
  "desc": "صناعة التطبيقات بلغة Python من الصفر للاحتراف",
  "icon": "🐍",
  "badge": "badge-python",
  "levels": [
    {
      "title": "1. أول خطوات مع Python",
      "explanation": "<h3>أول برنامج في Python</h3><p>نبدأ بكشك الأمل، ونطبع رسالة الترحيب.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\"># هذا تعليق يتجاهله البرنامج</code></td><td>سطر يبدأ بـ # ولا يُنفَّذ، ويُستخدم لشرح الكود.</td></tr><tr><td><code dir=\"ltr\">print(\"أهلاً بك في كشك الأمل\")</code></td><td>1. يستدعي الدالة print، ويطبع النص أهلاً بك في كشك الأمل.</td></tr><tr><td><code dir=\"ltr\">print(\"عدد المنتجات:\", 3)</code></td><td>2. يطبع النص عدد المنتجات: ثم القيمة 3، مفصولين بمسافة.</td></tr></table><p><strong>الناتج:</strong> أهلاً بك في كشك الأمل، ثم: عدد المنتجات: 3</p><div class=\"note\">⚠️ في Python 3 لازم الأقواس مع print، أي print(\"x\") وليس print \"x\".</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما وظيفة الدالة print؟",
          "o": [
            "حفظ الملف على الجهاز",
            "عرض القيم على الشاشة",
            "حذف المتغيرات",
            "إنشاء دالة جديدة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تطبع print(\"مجموع\", 2 + 3)؟",
          "o": [
            "مجموع 23",
            "مجموع 5",
            "مجموع 2 + 3",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما رمز التعليق في Python؟",
          "o": [
            "//",
            "#",
            "<!-- -->",
            "/* */"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أي سطر صحيح في Python 3؟",
          "o": [
            "print(\"أهلاً\")",
            "print \"أهلاً\"",
            "Print(\"أهلاً\")",
            "printf(\"أهلاً\")"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يتجاهل المفسر؟",
          "o": [
            "السطور اللي بتبدأ بـ #",
            "كل السطور",
            "الأرقام فقط",
            "الدوال"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني Indentation؟",
          "o": [
            "المسافات في بداية السطر اللي بتحدد البنية",
            "لون الكود",
            "حجم الملف",
            "اسم المبرمج"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الفائدة من التعليقات؟",
          "o": [
            "تشرح الكود للقارئ ولا تُنفّذ",
            "تسرّع البرنامج",
            "تمنع الأخطاء تلقائياً",
            "تحذف السطر"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لو كتبت print بحرف كبير P، ماذا يحدث؟",
          "o": [
            "يشتغل عادي",
            "خطأ NameError لأن الأسماء حساسة لحالة الأحرف",
            "يطبع بالإنجليزي",
            "يحذف الشاشة"
          ],
          "a": 1
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ما وظيفة الدالة print؟",
          "o": [
            "حفظ الملف على الجهاز",
            "عرض القيم على الشاشة",
            "حذف المتغيرات",
            "إنشاء دالة جديدة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تطبع print(\"مجموع\", 2 + 3)؟",
          "o": [
            "مجموع 23",
            "مجموع 5",
            "مجموع 2 + 3",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما رمز التعليق في Python؟",
          "o": [
            "//",
            "#",
            "<!-- -->",
            "/* */"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "أي سطر صحيح في Python 3؟",
          "o": [
            "print(\"أهلاً\")",
            "print \"أهلاً\"",
            "Print(\"أهلاً\")",
            "printf(\"أهلاً\")"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يتجاهل المفسر؟",
          "o": [
            "السطور اللي بتبدأ بـ #",
            "كل السطور",
            "الأرقام فقط",
            "الدوال"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني Indentation؟",
          "o": [
            "المسافات في بداية السطر اللي بتحدد البنية",
            "لون الكود",
            "حجم الملف",
            "اسم المبرمج"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الفائدة من التعليقات؟",
          "o": [
            "تشرح الكود للقارئ ولا تُنفّذ",
            "تسرّع البرنامج",
            "تمنع الأخطاء تلقائياً",
            "تحذف السطر"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لو كتبت print بحرف كبير P، ماذا يحدث؟",
          "o": [
            "يشتغل عادي",
            "خطأ NameError لأن الأسماء حساسة لحالة الأحرف",
            "يطبع بالإنجليزي",
            "يحذف الشاشة"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "2. الأنواع والمتغيرات",
      "explanation": "<h3>المتغيرات والأنواع</h3><p>نخزّن رصيد الكشك في متغير، ونعرف نوعه.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">رصيد = 100</code></td><td>1. ينشئ متغيراً اسمه رصيد، ويخزّن فيه الرقم 100.</td></tr><tr><td><code dir=\"ltr\">رصيد = رصيد - 20</code></td><td>2. يحسب 100 - 20 = 80، ويخزّن الناتج في رصيد، فتتغير القيمة.</td></tr><tr><td><code dir=\"ltr\">print(رصيد)</code></td><td>3. يطبع 80.</td></tr><tr><td><code dir=\"ltr\">print(type(رصيد))</code></td><td>4. type تعرف نوع القيمة، والرقم الصحيح نوعه int.</td></tr></table><p><strong>الناتج:</strong> 80، ثم <class 'int'></p><h4>أنواع أخرى</h4><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">اسم = \"كشك الأمل\"</code></td><td>نص، نوعه str.</td></tr><tr><td><code dir=\"ltr\">سعر = 2.5</code></td><td>رقم عشري، نوعه float.</td></tr><tr><td><code dir=\"ltr\">مفتوح = True</code></td><td>قيمة منطقية، نوعها bool.</td></tr><tr><td><code dir=\"ltr\">باقي = None</code></td><td>تعني لا توجد قيمة.</td></tr></table><div class=\"tip\">💡 الأسماء في Python حساسة لحالة الأحرف، فـ رصيد و رصيد متغيران مختلفان.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما هو المتغير؟",
          "o": [
            "اسم يحمل قيمة ويمكن تغييرها",
            "نوع من الدوال",
            "رسالة خطأ",
            "ملف على القرص"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما نوع القيمة 3.5؟",
          "o": [
            "int",
            "float",
            "str",
            "bool"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما نوع القيمة \"123\"؟",
          "o": [
            "int",
            "float",
            "str",
            "bool"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ما نوع القيمة True؟",
          "o": [
            "int",
            "str",
            "bool",
            "float"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع type(10)؟",
          "o": [
            "&lt;class 'int'&gt;",
            "10",
            "'int'",
            "int(10)"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي اسم متغير صحيح؟",
          "o": [
            "2name",
            "my-name",
            "my_name",
            "class"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا يحمل المتغير x بعد x = 5 ثم x += 2؟",
          "o": [
            "5",
            "2",
            "7",
            "52"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا تعني None؟",
          "o": [
            "الرقم صفر",
            "النص الفارغ",
            "لا يوجد قيمة",
            "خطأ في البرنامج"
          ],
          "a": 2
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ما هو المتغير؟",
          "o": [
            "اسم يحمل قيمة ويمكن تغييرها",
            "نوع من الدوال",
            "رسالة خطأ",
            "ملف على القرص"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما نوع القيمة 3.5؟",
          "o": [
            "int",
            "float",
            "str",
            "bool"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما نوع القيمة \"123\"؟",
          "o": [
            "int",
            "float",
            "str",
            "bool"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ما نوع القيمة True؟",
          "o": [
            "int",
            "str",
            "bool",
            "float"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع type(10)؟",
          "o": [
            "&lt;class 'int'&gt;",
            "10",
            "'int'",
            "int(10)"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي اسم متغير صحيح؟",
          "o": [
            "2name",
            "my-name",
            "my_name",
            "class"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا يحمل المتغير x بعد x = 5 ثم x += 2؟",
          "o": [
            "5",
            "2",
            "7",
            "52"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا تعني None؟",
          "o": [
            "الرقم صفر",
            "النص الفارغ",
            "لا يوجد قيمة",
            "خطأ في البرنامج"
          ],
          "a": 2
        }
      ]
    },
    {
      "title": "3. النصوص",
      "explanation": "<h3>التعامل مع النصوص</h3><p>نتعامل مع اسم الكشك كنص: نقرأ حروفه، ونستبدل جزءاً منه.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">اسم = \"كشك الأمل\"</code></td><td>1. يخزّن النص كشك الأمل في المتغير اسم.</td></tr><tr><td><code dir=\"ltr\">print(اسم[0])</code></td><td>2. الترقيم يبدأ من 0، فالحرف رقم 0 هو ك.</td></tr><tr><td><code dir=\"ltr\">print(len(اسم))</code></td><td>3. len يعد الحروف والمسافات، وعددها 9.</td></tr><tr><td><code dir=\"ltr\">print(اسم.replace(\"الأمل\", \"النور\"))</code></td><td>4. يبحث عن الأمل ويستبدلها بالنور، ويطبع النص الجديد. النص الأصلي لا يتغير.</td></tr></table><p><strong>الناتج:</strong> ك، ثم 9، ثم كشك النور</p><div class=\"note\">⚠️ النص في Python لا يتغير بعد إنشائه. الدوال النصية ترجع نصاً جديداً، فلازم تخزّن النتيجة لو احتجتها.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ماذا تعطي \"بايثون\"[0]؟",
          "o": [
            "ب",
            "ي",
            "ن",
            "خطأ"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي \"abcd\"[1:3]؟",
          "o": [
            "ab",
            "bc",
            "abc",
            "cd"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي len(\"hi\")؟",
          "o": [
            "1",
            "2",
            "3",
            "hi"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل strip()؟",
          "o": [
            "تحول النص لحروف كبيرة",
            "تشيل المسافات من الأطراف",
            "تقسم النص",
            "تحذف النص كله"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي \"a-b\".replace(\"-\", \"+\")؟",
          "o": [
            "a-b",
            "a+b",
            "a+-b",
            "ab"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي \"x y z\".split()؟",
          "o": [
            "'x y z'",
            "['x', 'y', 'z']",
            "['xyz']",
            "x,y,z"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل النص قابل للتغيير بعد إنشائه؟",
          "o": [
            "نعم، بشكل مباشر",
            "لا، الدوال بترجع نص جديد",
            "نعم، بأي طريقة",
            "فقط الأرقام"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي 'ab' in 'cabd'؟",
          "o": [
            "True",
            "False",
            "خطأ",
            "None"
          ],
          "a": 0
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ماذا تعطي \"بايثون\"[0]؟",
          "o": [
            "ب",
            "ي",
            "ن",
            "خطأ"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي \"abcd\"[1:3]؟",
          "o": [
            "ab",
            "bc",
            "abc",
            "cd"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي len(\"hi\")؟",
          "o": [
            "1",
            "2",
            "3",
            "hi"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل strip()؟",
          "o": [
            "تحول النص لحروف كبيرة",
            "تشيل المسافات من الأطراف",
            "تقسم النص",
            "تحذف النص كله"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي \"a-b\".replace(\"-\", \"+\")؟",
          "o": [
            "a-b",
            "a+b",
            "a+-b",
            "ab"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي \"x y z\".split()؟",
          "o": [
            "'x y z'",
            "['x', 'y', 'z']",
            "['xyz']",
            "x,y,z"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل النص قابل للتغيير بعد إنشائه؟",
          "o": [
            "نعم، بشكل مباشر",
            "لا، الدوال بترجع نص جديد",
            "نعم، بأي طريقة",
            "فقط الأرقام"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي 'ab' in 'cabd'؟",
          "o": [
            "True",
            "False",
            "خطأ",
            "None"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "4. المدخلات والمخرجات والعمليات",
      "explanation": "<h3>العمليات والنصوص المنسقة</h3><p>نحسب إجمالي فاتورة منتج، ونعرض النتيجة بجملة واضحة.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">سعر = 5</code></td><td>1. يخزّن سعر التفاح 5 جنيه.</td></tr><tr><td><code dir=\"ltr\">كمية = 4</code></td><td>2. يخزّن عدد القطع 4.</td></tr><tr><td><code dir=\"ltr\">print(سعر * كمية)</code></td><td>3. يضرب 5 × 4 ويطبع 20.</td></tr><tr><td><code dir=\"ltr\">print(f\"الإجمالي: {سعر * كمية} جنيه\")</code></td><td>4. f-string تكتب المتغيرات داخل {} وتحسب ما بداخلها، فتطبع: الإجمالي: 20 جنيه.</td></tr></table><p><strong>الناتج:</strong> 20، ثم الإجمالي: 20 جنيه</p><h4>input يقرأ من المستخدم</h4><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">عدد = int(input(\"كم قطعة؟ \"))</code></td><td>يعرض السؤال وينتظر الكتابة، والقيمة اللي تتكتب تكون نص، فـ int تحوّلها لرقم صحيح.</td></tr><tr><td><code dir=\"ltr\">print(عدد * 5)</code></td><td>يضرب العدد اللي المستخدم كتبه في 5 ويطبع الناتج.</td></tr></table><div class=\"note\">⚠️ input دائماً يرجع نصاً، فلو هتحسب بيه لازم تحوّله بـ int أو float.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ماذا ترجع input() دايماً؟",
          "o": [
            "رقم",
            "نص",
            "bool",
            "None"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "كيف نحوّل \"5\" لرقم صحيح؟",
          "o": [
            "float(\"5\")",
            "int(\"5\")",
            "str(5)",
            "bool(\"5\")"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تطبع f\"مجموع {2+3}\"؟",
          "o": [
            "مجموع 2+3",
            "مجموع 5",
            "مجموع {2+3}",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي 7 // 2؟",
          "o": [
            "3.5",
            "3",
            "4",
            "1"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي 2 ** 3؟",
          "o": [
            "6",
            "5",
            "8",
            "9"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو كتب المستخدم حروف في int(input())؟",
          "o": [
            "يطبع صفر",
            "ValueError يوقف البرنامج لو ما اتعالجش",
            "يتجاهل الحروف",
            "يحول الحروف لأرقام"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني :.2f في f-string؟",
          "o": [
            "رقمين عشريين",
            "حرفين",
            "الرقم اثنين",
            "تنسيق نص"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الفرق بين / و //؟",
          "o": [
            "لا فرق",
            "/ قسمة عادية و // قسمة صحيحة",
            "/ للنص و // للرقم",
            "// أسرع فقط"
          ],
          "a": 1
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ماذا ترجع input() دايماً؟",
          "o": [
            "رقم",
            "نص",
            "bool",
            "None"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "كيف نحوّل \"5\" لرقم صحيح؟",
          "o": [
            "float(\"5\")",
            "int(\"5\")",
            "str(5)",
            "bool(\"5\")"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تطبع f\"مجموع {2+3}\"؟",
          "o": [
            "مجموع 2+3",
            "مجموع 5",
            "مجموع {2+3}",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي 7 // 2؟",
          "o": [
            "3.5",
            "3",
            "4",
            "1"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي 2 ** 3؟",
          "o": [
            "6",
            "5",
            "8",
            "9"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو كتب المستخدم حروف في int(input())؟",
          "o": [
            "يطبع صفر",
            "ValueError يوقف البرنامج لو ما اتعالجش",
            "يتجاهل الحروف",
            "يحول الحروف لأرقام"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني :.2f في f-string؟",
          "o": [
            "رقمين عشريين",
            "حرفين",
            "الرقم اثنين",
            "تنسيق نص"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الفرق بين / و //؟",
          "o": [
            "لا فرق",
            "/ قسمة عادية و // قسمة صحيحة",
            "/ للنص و // للرقم",
            "// أسرع فقط"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "5. الشروط والمنطق",
      "explanation": "<h3>الشروط: هل الرصيد يكفي؟</h3><p>قبل ما نسمح بالشراء، نتأكد أن الرصيد يكفي.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">رصيد = 80</code></td><td>1. يخزّن الرصيد 80.</td></tr><tr><td><code dir=\"ltr\">if رصيد &gt;= 50:</code></td><td>2. يسأل: هل الرصيد 50 أو أكتر؟ 80 أكبر، فالإجابة نعم، فيدخل داخل الشرط.</td></tr><tr><td><code dir=\"ltr\">    print(\"تقدر تشتري\")</code></td><td>3. ينفّذ هذا السطر لأن الشرط تحقق. لاحظ المسافة قبل print، وهي تحدد أن السطر داخل الشرط.</td></tr><tr><td><code dir=\"ltr\">elif رصيد &gt;= 20:</code></td><td>4. لو الشرط الأول ما تحققش، يجرب هذا الشرط.</td></tr><tr><td><code dir=\"ltr\">    print(\"رصيد قليل\")</code></td><td>5. ينفّذ لو تحقق الشرط الثاني فقط.</td></tr><tr><td><code dir=\"ltr\">else:</code></td><td>6. لو ما تحقق أي شرط، ينفذ الكود ده.</td></tr><tr><td><code dir=\"ltr\">    print(\"الرصيد لا يكفي\")</code></td><td>7. يطبع الرسالة في الحالة دي.</td></tr></table><p><strong>الناتج:</strong> تقدر تشتري</p><div class=\"note\">⚠️ Python تعتمد على المسافات في بداية السطر لتحديد داخل الشرط. لو اختلفت المسافات يظهر خطأ.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ماذا يحدث لو الشرط في if صحيح؟",
          "o": [
            "ينفذ الكود اللي تحته",
            "يتخطى الكود",
            "يتوقف البرنامج",
            "يطبع خطأ"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما وظيفة elif؟",
          "o": [
            "شرط إضافي لو الشرط اللي قبله غلط",
            "تكرار الكود",
            "تعريف دالة",
            "حذف الشرط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الخطأ في: if x > 5 بدون نقطتين؟",
          "o": [
            "لا يوجد خطأ",
            "ينقصه : في آخر السطر",
            "ينقصه ;",
            "ينقصه ()"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي True and False؟",
          "o": [
            "True",
            "False",
            "None",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي False or True؟",
          "o": [
            "False",
            "True",
            "None",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي 'a' in 'abc'؟",
          "o": [
            "False",
            "True",
            "خطأ",
            "'a'"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني 5 = 5 في شرط if؟",
          "o": [
            "مقارنة صحيحة",
            "خطأ في الكود، المقارنة بـ ==",
            "تخزين الرقم",
            "تكرار"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما نتيجة not (5 > 3)؟",
          "o": [
            "True",
            "False",
            "None",
            "خطأ"
          ],
          "a": 1
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ماذا يحدث لو الشرط في if صحيح؟",
          "o": [
            "ينفذ الكود اللي تحته",
            "يتخطى الكود",
            "يتوقف البرنامج",
            "يطبع خطأ"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما وظيفة elif؟",
          "o": [
            "شرط إضافي لو الشرط اللي قبله غلط",
            "تكرار الكود",
            "تعريف دالة",
            "حذف الشرط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الخطأ في: if x > 5 بدون نقطتين؟",
          "o": [
            "لا يوجد خطأ",
            "ينقصه : في آخر السطر",
            "ينقصه ;",
            "ينقصه ()"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي True and False؟",
          "o": [
            "True",
            "False",
            "None",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي False or True؟",
          "o": [
            "False",
            "True",
            "None",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي 'a' in 'abc'؟",
          "o": [
            "False",
            "True",
            "خطأ",
            "'a'"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني 5 = 5 في شرط if؟",
          "o": [
            "مقارنة صحيحة",
            "خطأ في الكود، المقارنة بـ ==",
            "تخزين الرقم",
            "تكرار"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما نتيجة not (5 > 3)؟",
          "o": [
            "True",
            "False",
            "None",
            "خطأ"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "6. الحلقات",
      "explanation": "<h3>الحلقات: مجموع الأسعار</h3><p>عندنا أسعار ثلاثة منتجات، ونجمعها كلها بحلقة.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">أسعار = [5, 3, 10]</code></td><td>1. يخزّن قائمة الأسعار: 5 و3 و10.</td></tr><tr><td><code dir=\"ltr\">مجموع = 0</code></td><td>2. يبدأ المجموع من صفر.</td></tr><tr><td><code dir=\"ltr\">for س in أسعار:</code></td><td>3. يمر على كل سعر في القائمة واحد بعد الآخر، وفي كل دورة س تأخذ سعر المنتج الحالي.</td></tr><tr><td><code dir=\"ltr\">    مجموع += س</code></td><td>4. يضيف السعر الحالي إلى المجموع. الدورة الأولى 0+5، ثم 5+3، ثم 8+10.</td></tr><tr><td><code dir=\"ltr\">print(مجموع)</code></td><td>5. بعد انتهاء الحلقة يطبع المجموع النهائي.</td></tr></table><p><strong>الناتج:</strong> 18</p><h4>range: تكرار بعدد محدد</h4><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">for i in range(3):</code></td><td>range(3) تعطي الأرقام 0 و1 و2، فالحلقة تتكرر 3 مرات.</td></tr><tr><td><code dir=\"ltr\">    print(i)</code></td><td>يطبع كل رقم في دورته.</td></tr></table><p><strong>الناتج:</strong> 0 ثم 1 ثم 2</p>",
      "questions": [
        {
          "type": "mcq",
          "q": "كم مرة تتكرر for i in range(3)؟",
          "o": [
            "2",
            "3",
            "4",
            "لانهائي"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما أول قيمة لـ i في range(1, 4)؟",
          "o": [
            "0",
            "1",
            "3",
            "4"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي range(0, 10, 2) من القيم؟",
          "o": [
            "0 1 2 3",
            "0 2 4 6 8",
            "2 4 6 8 10",
            "0 10 2"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني break؟",
          "o": [
            "توقف الحلقة فوراً",
            "تخطَّ الدورة",
            "تكرار الحلقة",
            "تعريف متغير"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني continue؟",
          "o": [
            "توقف الحلقة فوراً",
            "تخطَّ الدورة الحالية وكمل",
            "حذف المتغير",
            "طباعة الرقم"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي enumerate؟",
          "o": [
            "الرقم والعنصر مع بعض",
            "العناصر فقط",
            "عدد العناصر",
            "الترتيب العكسي"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الذي يوقف while؟",
          "o": [
            "الشرط يبقى False",
            "الشرط يبقى True",
            "البرنامج ينتهي دائماً",
            "لا شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "كم عنصر تولّده range(5)؟",
          "o": [
            "4",
            "5",
            "6",
            "0"
          ],
          "a": 1
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "كم مرة تتكرر for i in range(3)؟",
          "o": [
            "2",
            "3",
            "4",
            "لانهائي"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما أول قيمة لـ i في range(1, 4)؟",
          "o": [
            "0",
            "1",
            "3",
            "4"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي range(0, 10, 2) من القيم؟",
          "o": [
            "0 1 2 3",
            "0 2 4 6 8",
            "2 4 6 8 10",
            "0 10 2"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني break؟",
          "o": [
            "توقف الحلقة فوراً",
            "تخطَّ الدورة",
            "تكرار الحلقة",
            "تعريف متغير"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني continue؟",
          "o": [
            "توقف الحلقة فوراً",
            "تخطَّ الدورة الحالية وكمل",
            "حذف المتغير",
            "طباعة الرقم"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي enumerate؟",
          "o": [
            "الرقم والعنصر مع بعض",
            "العناصر فقط",
            "عدد العناصر",
            "الترتيب العكسي"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الذي يوقف while؟",
          "o": [
            "الشرط يبقى False",
            "الشرط يبقى True",
            "البرنامج ينتهي دائماً",
            "لا شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "كم عنصر تولّده range(5)؟",
          "o": [
            "4",
            "5",
            "6",
            "0"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "7. القوائم List",
      "explanation": "<h3>القوائم List</h3><p>نخزّن أسماء المنتجات في قائمة، ونضيف ونحذف منها.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">منتجات = [\"تفاح\", \"خبز\", \"لبن\"]</code></td><td>1. ينشئ قائمة بثلاثة منتجات، ترقيمها 0 و1 و2.</td></tr><tr><td><code dir=\"ltr\">print(منتجات[0])</code></td><td>2. يطبع العنصر رقم 0، وهو تفاح.</td></tr><tr><td><code dir=\"ltr\">منتجات.append(\"أرز\")</code></td><td>3. يضيف أرز في آخر القائمة.</td></tr><tr><td><code dir=\"ltr\">منتجات.remove(\"خبز\")</code></td><td>4. يحذف أول ظهور للخبز من القائمة.</td></tr><tr><td><code dir=\"ltr\">print(len(منتجات))</code></td><td>5. يطبع عدد العناصر الحالي، وهو 3.</td></tr><tr><td><code dir=\"ltr\">print(منتجات)</code></td><td>6. يطبع القائمة كاملة بالشكل الحالي.</td></tr></table><p><strong>الناتج:</strong> تفاح، ثم 3، ثم ['تفاح', 'لبن', 'أرز']</p><div class=\"tip\">💡 لو عايز تعرف مكان عنصر، استخدم منتجات.index(\"لبن\").</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما أول عنصر في [\"a\", \"b\"]؟",
          "o": [
            "b",
            "a",
            "\"a\"",
            "0"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي len([1, 2, 3, 4])؟",
          "o": [
            "3",
            "4",
            "5",
            "1"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الدالة اللي تضيف عنصر في آخر القائمة؟",
          "o": [
            "add()",
            "append()",
            "push()",
            "insert_end()"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي [1, 2, 3, 4][1:3]؟",
          "o": [
            "[1, 2]",
            "[2, 3]",
            "[1, 2, 3]",
            "[2, 3, 4]"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يعني الفهرس -1؟",
          "o": [
            "أول عنصر",
            "آخر عنصر",
            "خطأ",
            "عنصر محذوف"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل تقدر تغيّر عنصر في القائمة بعد إنشائها؟",
          "o": [
            "لا أبداً",
            "نعم، بالفهرس",
            "فقط إذا كانت أرقام",
            "فقط داخل الدوال"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل pop()؟",
          "o": [
            "تحذف الأخير وترجعه",
            "تضيف في الأول",
            "ترتب القائمة",
            "تنسخ القائمة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي [3, 1, 2] بعد sort()؟",
          "o": [
            "[3, 1, 2]",
            "[1, 2, 3]",
            "[3, 2, 1]",
            "[1, 3, 2]"
          ],
          "a": 1
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ما أول عنصر في [\"a\", \"b\"]؟",
          "o": [
            "b",
            "a",
            "\"a\"",
            "0"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي len([1, 2, 3, 4])؟",
          "o": [
            "3",
            "4",
            "5",
            "1"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الدالة اللي تضيف عنصر في آخر القائمة؟",
          "o": [
            "add()",
            "append()",
            "push()",
            "insert_end()"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي [1, 2, 3, 4][1:3]؟",
          "o": [
            "[1, 2]",
            "[2, 3]",
            "[1, 2, 3]",
            "[2, 3, 4]"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يعني الفهرس -1؟",
          "o": [
            "أول عنصر",
            "آخر عنصر",
            "خطأ",
            "عنصر محذوف"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل تقدر تغيّر عنصر في القائمة بعد إنشائها؟",
          "o": [
            "لا أبداً",
            "نعم، بالفهرس",
            "فقط إذا كانت أرقام",
            "فقط داخل الدوال"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل pop()؟",
          "o": [
            "تحذف الأخير وترجعه",
            "تضيف في الأول",
            "ترتب القائمة",
            "تنسخ القائمة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي [3, 1, 2] بعد sort()؟",
          "o": [
            "[3, 1, 2]",
            "[1, 2, 3]",
            "[3, 2, 1]",
            "[1, 3, 2]"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "8. الـ Tuple والـ Set",
      "explanation": "<h3>Tuple وSet</h3><p>Tuple قائمة ثابتة، وSet مجموعة بدون تكرار.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">نقطة = (10, 20)</code></td><td>1. ينشئ Tuple ثابت بين الأقواس، ما ينفعش يتغير بعد إنشائه.</td></tr><tr><td><code dir=\"ltr\">print(نقطة[0])</code></td><td>2. يطبع 10 لأن الوصول للعناصر كالقائمة.</td></tr><tr><td><code dir=\"ltr\">أنواع = {\"تفاح\", \"تفاح\", \"خبز\"}</code></td><td>3. Set بين الأقواس المعقوفة، وبيشيل التكرار تلقائياً، فيبقى فيه تفاح وخبز بس.</td></tr><tr><td><code dir=\"ltr\">print(len(أنواع))</code></td><td>4. يطبع 2 لأن التكرار اتشال.</td></tr></table><p><strong>الناتج:</strong> 10، ثم 2</p><div class=\"note\">⚠️ Set لا يحافظ على الترتيب، فلو الترتيب مهم استخدم list.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الفرق الأساسي بين list و tuple؟",
          "o": [
            "الـ tuple يمكن تغييره",
            "الـ list ثابتة",
            "الـ tuple ما ينفعش تغيّرها بعد إنشائها",
            "لا فرق"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي len((1, 2, 3))؟",
          "o": [
            "1",
            "2",
            "3",
            "خطأ"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي {1, 2, 2, 3}؟",
          "o": [
            "{1, 2, 2, 3}",
            "{1, 2, 3}",
            "[1, 2, 3]",
            "(1, 2, 3)"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الدالة اللي تضيف عنصر لـ set؟",
          "o": [
            "append",
            "add",
            "push",
            "insert"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو أضفت قيمة موجودة في set؟",
          "o": [
            "تتكرر",
            "تتجاهل ولا تتكرر",
            "يحدث خطأ",
            "تتحول لقائمة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الفائدة الأساسية من set؟",
          "o": [
            "إزالة التكرار بسرعة وفحص وجود العنصر",
            "ترتيب القيم",
            "تغيير نوع البيانات",
            "حفظ الملفات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي (5,)[0]؟",
          "o": [
            "(5,)",
            "5",
            "خطأ",
            "None"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "لو تحتاج بيانات ثابتة لا تتغير، أي نوع تختار؟",
          "o": [
            "list",
            "tuple",
            "dict",
            "set"
          ],
          "a": 1
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ما الفرق الأساسي بين list و tuple؟",
          "o": [
            "الـ tuple يمكن تغييره",
            "الـ list ثابتة",
            "الـ tuple ما ينفعش تغيّرها بعد إنشائها",
            "لا فرق"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي len((1, 2, 3))؟",
          "o": [
            "1",
            "2",
            "3",
            "خطأ"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي {1, 2, 2, 3}؟",
          "o": [
            "{1, 2, 2, 3}",
            "{1, 2, 3}",
            "[1, 2, 3]",
            "(1, 2, 3)"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الدالة اللي تضيف عنصر لـ set؟",
          "o": [
            "append",
            "add",
            "push",
            "insert"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو أضفت قيمة موجودة في set؟",
          "o": [
            "تتكرر",
            "تتجاهل ولا تتكرر",
            "يحدث خطأ",
            "تتحول لقائمة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الفائدة الأساسية من set؟",
          "o": [
            "إزالة التكرار بسرعة وفحص وجود العنصر",
            "ترتيب القيم",
            "تغيير نوع البيانات",
            "حفظ الملفات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي (5,)[0]؟",
          "o": [
            "(5,)",
            "5",
            "خطأ",
            "None"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "لو تحتاج بيانات ثابتة لا تتغير، أي نوع تختار؟",
          "o": [
            "list",
            "tuple",
            "dict",
            "set"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "9. القواميس Dictionary",
      "explanation": "<h3>القواميس Dictionary</h3><p>نمثل المنتج بقاموس فيه مفتاح ومعه قيمة.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">منتج = {\"الاسم\": \"تفاح\", \"السعر\": 5}</code></td><td>1. ينشئ قاموساً فيه مفتاحان: الاسم وقيمته تفاح، والسعر وقيمته 5.</td></tr><tr><td><code dir=\"ltr\">print(منتج[\"الاسم\"])</code></td><td>2. يطبع قيمة المفتاح الاسم، وهي تفاح.</td></tr><tr><td><code dir=\"ltr\">print(منتج.get(\"الخصم\", 0))</code></td><td>3. المفتاح الخصم غير موجود، فـ get ترجع القيمة الاحتياطية 0.</td></tr><tr><td><code dir=\"ltr\">منتج[\"السعر\"] = 6</code></td><td>4. يغيّر قيمة السعر إلى 6.</td></tr><tr><td><code dir=\"ltr\">for مفتاح, قيمة in منتج.items():</code></td><td>5. يمر على كل مفتاح مع قيمته.</td></tr><tr><td><code dir=\"ltr\">    print(مفتاح, قيمة)</code></td><td>6. يطبع كل زوج: الاسم تفاح، ثم السعر 6.</td></tr></table><p><strong>الناتج:</strong> تفاح، ثم 0، ثم الاسم تفاح والسعر 6</p><div class=\"note\">⚠️ لو استخدمت منتج[\"الخصم\"] والمفتاح غير موجود يظهر خطأ KeyError. استخدم get لتجنّب ذلك.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الذي يخزنه القاموس؟",
          "o": [
            "مفاتيح وقيم",
            "أرقام فقط",
            "دوال فقط",
            "ملفات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي {\"a\": 1}[\"a\"]؟",
          "o": [
            "\"a\"",
            "1",
            "a",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع get(\"x\", 0) لو المفتاح x مش موجود؟",
          "o": [
            "خطأ KeyError",
            "0",
            "None دائماً",
            "\"x\""
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "كيف تضيف مفتاح جديد لقاموس d؟",
          "o": [
            "d.add(\"k\", 1)",
            "d[\"k\"] = 1",
            "d.push(\"k\")",
            "d = \"k\" + 1"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع keys()؟",
          "o": [
            "كل القيم",
            "كل المفاتيح",
            "عدد العناصر",
            "أول عنصر"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل يتكرر المفتاح الواحد في القاموس؟",
          "o": [
            "لا، الجديد يحل محل القديم",
            "نعم دائماً",
            "فقط إذا اختلفت القيمة",
            "يحدث خطأ دائماً"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل del d[\"k\"]؟",
          "o": [
            "تحذف المفتاح k وقيمته",
            "تعرض القيمة",
            "تنسخ القاموس",
            "تغيّر نوع القيمة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "كيف تمر على المفتاح والقيمة مع بعض؟",
          "o": [
            "for x in d",
            "for k, v in d.items()",
            "for d.values()",
            "for k in d.keys:"
          ],
          "a": 1
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ما الذي يخزنه القاموس؟",
          "o": [
            "مفاتيح وقيم",
            "أرقام فقط",
            "دوال فقط",
            "ملفات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي {\"a\": 1}[\"a\"]؟",
          "o": [
            "\"a\"",
            "1",
            "a",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع get(\"x\", 0) لو المفتاح x مش موجود؟",
          "o": [
            "خطأ KeyError",
            "0",
            "None دائماً",
            "\"x\""
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "كيف تضيف مفتاح جديد لقاموس d؟",
          "o": [
            "d.add(\"k\", 1)",
            "d[\"k\"] = 1",
            "d.push(\"k\")",
            "d = \"k\" + 1"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع keys()؟",
          "o": [
            "كل القيم",
            "كل المفاتيح",
            "عدد العناصر",
            "أول عنصر"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "هل يتكرر المفتاح الواحد في القاموس؟",
          "o": [
            "لا، الجديد يحل محل القديم",
            "نعم دائماً",
            "فقط إذا اختلفت القيمة",
            "يحدث خطأ دائماً"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل del d[\"k\"]؟",
          "o": [
            "تحذف المفتاح k وقيمته",
            "تعرض القيمة",
            "تنسخ القاموس",
            "تغيّر نوع القيمة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "كيف تمر على المفتاح والقيمة مع بعض؟",
          "o": [
            "for x in d",
            "for k, v in d.items()",
            "for d.values()",
            "for k in d.keys:"
          ],
          "a": 1
        }
      ]
    },
    {
      "title": "10. الدوال Functions",
      "explanation": "<h3>الدوال Functions</h3><p>نكتب دالة تحسب ثمن منتج حسب الكمية.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">def احسب_الثمن(سعر, كمية=1):</code></td><td>1. يعرّف دالة اسمها احسب_الثمن. الكمية لها قيمة افتراضية 1 لو ما تبعتش.</td></tr><tr><td><code dir=\"ltr\">    return سعر * كمية</code></td><td>2. يضرب السعر في الكمية، ويرجع الناتج لمن استدعى الدالة.</td></tr><tr><td><code dir=\"ltr\">print(احسب_الثمن(5, 4))</code></td><td>3. يستدعي الدالة بالسعر 5 والكمية 4، فتحسب 20 ويطبعها.</td></tr><tr><td><code dir=\"ltr\">print(احسب_الثمن(5))</code></td><td>4. ما بعتش كمية، فتأخذ القيمة الافتراضية 1، وتطبع 5.</td></tr></table><p><strong>الناتج:</strong> 20، ثم 5</p><div class=\"note\">⚠️ لو نسيت return، الدالة ترجع None.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الكلمة اللي تبدأ بيها تعريف الدالة؟",
          "o": [
            "function",
            "def",
            "func",
            "define"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع الدالة لو مفيش return؟",
          "o": [
            "0",
            "None",
            "الاسم",
            "خطأ دائماً"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تطبع print(تحية()) في المثال؟",
          "o": [
            "أهلاً صديقي",
            "تحية",
            "خطأ",
            "لا شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني return؟",
          "o": [
            "ترجع قيمة من الدالة",
            "تطبع النص",
            "تحذف الدالة",
            "تكرر الدالة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما فائدة الدوال؟",
          "o": [
            "إعادة استخدام الكود وتنظيمه",
            "تغيير نوع المتغير",
            "تسريع الشاشة",
            "حذف الملفات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي تعريف صحيح؟",
          "o": [
            "def add(a, b): return a + b",
            "function add(a, b) { return a + b }",
            "add = def(a, b)",
            "def add a b"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو حاولت تستخدم متغير جوه الدالة من برا؟",
          "o": [
            "يتطبع عادي",
            "خطأ NameError لأن المتغير داخل نطاق الدالة",
            "يتحول لرقم",
            "يتحذف تلقائياً"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما معنى المعامل الافتراضي؟",
          "o": [
            "قيمة تُستخدم لو مش هتتبعت",
            "معامل ممنوع",
            "دالة داخل دالة",
            "خطأ في الكود"
          ],
          "a": 0
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ما الكلمة اللي تبدأ بيها تعريف الدالة؟",
          "o": [
            "function",
            "def",
            "func",
            "define"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع الدالة لو مفيش return؟",
          "o": [
            "0",
            "None",
            "الاسم",
            "خطأ دائماً"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تطبع print(تحية()) في المثال؟",
          "o": [
            "أهلاً صديقي",
            "تحية",
            "خطأ",
            "لا شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني return؟",
          "o": [
            "ترجع قيمة من الدالة",
            "تطبع النص",
            "تحذف الدالة",
            "تكرر الدالة"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما فائدة الدوال؟",
          "o": [
            "إعادة استخدام الكود وتنظيمه",
            "تغيير نوع المتغير",
            "تسريع الشاشة",
            "حذف الملفات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي تعريف صحيح؟",
          "o": [
            "def add(a, b): return a + b",
            "function add(a, b) { return a + b }",
            "add = def(a, b)",
            "def add a b"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو حاولت تستخدم متغير جوه الدالة من برا؟",
          "o": [
            "يتطبع عادي",
            "خطأ NameError لأن المتغير داخل نطاق الدالة",
            "يتحول لرقم",
            "يتحذف تلقائياً"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما معنى المعامل الافتراضي؟",
          "o": [
            "قيمة تُستخدم لو مش هتتبعت",
            "معامل ممنوع",
            "دالة داخل دالة",
            "خطأ في الكود"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "11. الدوال المتقدمة وlambda والـ Comprehension",
      "explanation": "<h3>lambda وList Comprehension</h3><p>نكتب دوال قصيرة، ونحوّل قائمة أسعار بسطر واحد.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">مربع = lambda س: س * س</code></td><td>1. دالة قصيرة بدون اسم في سطر واحد، تربع الرقم.</td></tr><tr><td><code dir=\"ltr\">print(مربع(4))</code></td><td>2. يربع 4 ويطبع 16.</td></tr><tr><td><code dir=\"ltr\">أسعار = [5, 3, 10]</code></td><td>3. قائمة أسعار.</td></tr><tr><td><code dir=\"ltr\">print([س * 2 for س in أسعار])</code></td><td>4. يمر على كل سعر، ويضربه في 2، ويجمع النتائج في قائمة جديدة.</td></tr><tr><td><code dir=\"ltr\">print([س for س in أسعار if س &gt; 4])</code></td><td>5. يمر على الأسعار، ويحتفظ بالتي أكبر من 4 فقط.</td></tr></table><p><strong>الناتج:</strong> 16، ثم [10, 6, 20]، ثم [5, 10]</p>",
      "questions": [
        {
          "type": "mcq",
          "q": "ماذا تعطي (lambda x: x + 1)(4)؟",
          "o": [
            "4",
            "5",
            "x + 1",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي [x * 2 for x in [1, 2]]؟",
          "o": [
            "[1, 2]",
            "[2, 4]",
            "[1, 4]",
            "[2, 2]"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي [x for x in range(6) if x > 3]؟",
          "o": [
            "[4, 5]",
            "[0, 1, 2]",
            "[3, 4, 5]",
            "[4]"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي list(filter(lambda x: x > 2, [1, 3, 5]))؟",
          "o": [
            "[1, 3, 5]",
            "[3, 5]",
            "[1]",
            "[5]"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يعني *args في تعريف الدالة؟",
          "o": [
            "عدد غير محدد من المعاملات كـ tuple",
            "معامل ضروري",
            "نجمة للطباعة",
            "حذف المعاملات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يعني **kwargs؟",
          "o": [
            "معاملات بأسماء كـ dict",
            "عدد ثابت من القيم",
            "قائمة مرتبة",
            "خطأ"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي len([i for i in range(4)])؟",
          "o": [
            "3",
            "4",
            "5",
            "0"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الفرق بين map و filter؟",
          "o": [
            "map تحول كل عنصر، و filter تختار العناصر اللي تحقق شرط",
            "لا فرق",
            "filter تحول كل عنصر",
            "map تحذف العناصر"
          ],
          "a": 0
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ماذا تعطي (lambda x: x + 1)(4)؟",
          "o": [
            "4",
            "5",
            "x + 1",
            "خطأ"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي [x * 2 for x in [1, 2]]؟",
          "o": [
            "[1, 2]",
            "[2, 4]",
            "[1, 4]",
            "[2, 2]"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي [x for x in range(6) if x > 3]؟",
          "o": [
            "[4, 5]",
            "[0, 1, 2]",
            "[3, 4, 5]",
            "[4]"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي list(filter(lambda x: x > 2, [1, 3, 5]))؟",
          "o": [
            "[1, 3, 5]",
            "[3, 5]",
            "[1]",
            "[5]"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يعني *args في تعريف الدالة؟",
          "o": [
            "عدد غير محدد من المعاملات كـ tuple",
            "معامل ضروري",
            "نجمة للطباعة",
            "حذف المعاملات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يعني **kwargs؟",
          "o": [
            "معاملات بأسماء كـ dict",
            "عدد ثابت من القيم",
            "قائمة مرتبة",
            "خطأ"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي len([i for i in range(4)])؟",
          "o": [
            "3",
            "4",
            "5",
            "0"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الفرق بين map و filter؟",
          "o": [
            "map تحول كل عنصر، و filter تختار العناصر اللي تحقق شرط",
            "لا فرق",
            "filter تحول كل عنصر",
            "map تحذف العناصر"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "12. الملفات File I/O",
      "explanation": "<h3>قراءة وكتابة الملفات</h3><p>نحفظ فاتورة الكشك في ملف نصي، ونقرأها.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">with open(\"فاتورة.txt\", \"w\", encoding=\"utf-8\") as f:</code></td><td>1. يفتح الملف للكتابة. w تمسح المحتوى القديم، وencoding يحفظ الحروف العربية صح.</td></tr><tr><td><code dir=\"ltr\">    f.write(\"تفاح 5\\n\")</code></td><td>2. يكتب السطر تفاح 5 في الملف، و\\n تنزل سطر جديد.</td></tr><tr><td><code dir=\"ltr\">with open(\"فاتورة.txt\", \"r\", encoding=\"utf-8\") as f:</code></td><td>3. يفتح الملف للقراءة، وأمر with يقفله تلقائياً بعد الانتهاء.</td></tr><tr><td><code dir=\"ltr\">    print(f.read())</code></td><td>4. يقرأ محتوى الملف كله ويطبعه.</td></tr></table><p><strong>الناتج:</strong> تفاح 5</p><div class=\"note\">⚠️ وضع a يضيف في آخر الملف دون مسح، أما w فيمسح القديم.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ماذا يفعل الوضع \"r\"؟",
          "o": [
            "قراءة الملف",
            "كتابة الملف",
            "حذف الملف",
            "إنشاء مجلد"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يفعل الوضع \"w\" لو الملف موجود؟",
          "o": [
            "يضيف في الآخر",
            "يمسح المحتوى القديم ويكتب جديد",
            "يقرأ الملف",
            "يرفض الكتابة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يفعل الوضع \"a\"؟",
          "o": [
            "يمسح الملف",
            "يضيف في آخر الملف",
            "يقرأ السطر الأول",
            "يقفل الملف"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما فائدة with؟",
          "o": [
            "تقفل الملف تلقائياً بعد الانتهاء",
            "تسرّع القراءة",
            "تحول الملف لنص",
            "تحذف الملف"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع f.read()؟",
          "o": [
            "قائمة بالأسطر",
            "نص كامل الملف",
            "رقم",
            "bool"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الخطأ المتوقع لو الملف غير موجود وفتحته بوضع r؟",
          "o": [
            "FileNotFoundError",
            "ValueError",
            "TypeError",
            "لا يحدث شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل f.write()؟",
          "o": [
            "تقرأ الملف",
            "تكتب نص في الملف",
            "تحذف سطر",
            "تغلق الملف"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "لماذا نكتب encoding=\"utf-8\" مع النصوص العربية؟",
          "o": [
            "عشان الحروف العربية تتحفظ وتتقرأ صح",
            "عشان الملف يتضغط",
            "عشان يسرّع الكتابة",
            "ما فيش داعي له أبداً"
          ],
          "a": 0
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ماذا يفعل الوضع \"r\"؟",
          "o": [
            "قراءة الملف",
            "كتابة الملف",
            "حذف الملف",
            "إنشاء مجلد"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يفعل الوضع \"w\" لو الملف موجود؟",
          "o": [
            "يضيف في الآخر",
            "يمسح المحتوى القديم ويكتب جديد",
            "يقرأ الملف",
            "يرفض الكتابة"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يفعل الوضع \"a\"؟",
          "o": [
            "يمسح الملف",
            "يضيف في آخر الملف",
            "يقرأ السطر الأول",
            "يقفل الملف"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما فائدة with؟",
          "o": [
            "تقفل الملف تلقائياً بعد الانتهاء",
            "تسرّع القراءة",
            "تحول الملف لنص",
            "تحذف الملف"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا ترجع f.read()؟",
          "o": [
            "قائمة بالأسطر",
            "نص كامل الملف",
            "رقم",
            "bool"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الخطأ المتوقع لو الملف غير موجود وفتحته بوضع r؟",
          "o": [
            "FileNotFoundError",
            "ValueError",
            "TypeError",
            "لا يحدث شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل f.write()؟",
          "o": [
            "تقرأ الملف",
            "تكتب نص في الملف",
            "تحذف سطر",
            "تغلق الملف"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "لماذا نكتب encoding=\"utf-8\" مع النصوص العربية؟",
          "o": [
            "عشان الحروف العربية تتحفظ وتتقرأ صح",
            "عشان الملف يتضغط",
            "عشان يسرّع الكتابة",
            "ما فيش داعي له أبداً"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "13. الأخطاء Exceptions",
      "explanation": "<h3>معالجة الأخطاء</h3><p>لو المستخدم كتب كلام بدل رقم، البرنامج ما يتوقفش.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">try:</code></td><td>1. يجرب الكود اللي جواه، وده عشان لو فيه خطأ يتعالج.</td></tr><tr><td><code dir=\"ltr\">    كمية = int(\"أربعة\")</code></td><td>2. الكلمة أربعة ما ينفعش تتحول لرقم، فيحدث خطأ ValueError.</td></tr><tr><td><code dir=\"ltr\">except ValueError:</code></td><td>3. يلقط خطأ من نوع ValueError بدل ما البرنامج يتوقف.</td></tr><tr><td><code dir=\"ltr\">    print(\"اكتب رقماً\")</code></td><td>4. يطبع الرسالة اكتب رقماً.</td></tr><tr><td><code dir=\"ltr\">finally:</code></td><td>5. الجزء ده ينفذ دائماً، سواء حصل خطأ أو لا.</td></tr><tr><td><code dir=\"ltr\">    print(\"انتهى الفحص\")</code></td><td>6. يطبع انتهى الفحص.</td></tr></table><p><strong>الناتج:</strong> اكتب رقماً، ثم انتهى الفحص</p><div class=\"tip\">💡 امسك نوع الخطأ المحدد، ولا تكتب except فارغاً لأنه يخفي كل الأخطاء.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما وظيفة try و except؟",
          "o": [
            "التعامل مع الخطأ من غير ما البرنامج يتوقف",
            "تكرار الكود",
            "تعريف دالة",
            "حذف الملف"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الخطأ اللي يحصل لو كتب المستخدم حروف في int؟",
          "o": [
            "ValueError",
            "IndexError",
            "SyntaxError",
            "NameError"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الكتلة اللي بتتنفذ دايماً سواء حصل خطأ أو لأ؟",
          "o": [
            "else",
            "finally",
            "except",
            "raise"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل raise؟",
          "o": [
            "ترفع خطأ بنفسك",
            "تطبع النتيجة",
            "تحذف الدالة",
            "تكرر الكود"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو قسمت على صفر؟",
          "o": [
            "ZeroDivisionError",
            "النتيجة صفر",
            "خطأ في الطباعة",
            "لا يحدث شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "متى تنفذ كتلة else في try؟",
          "o": [
            "لو حصل خطأ",
            "لو ما حصلش خطأ",
            "دائماً",
            "أبداً"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الخطأ في استخدام except بدون تحديد نوع الخطأ؟",
          "o": [
            "لا يوجد خطأ",
            "يخفي أخطاء غير متوقعة ويصعّب الإصلاح",
            "يسرّع البرنامج",
            "يحذف الدوال"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يعني SyntaxError؟",
          "o": [
            "الكود مكتوب بشكل غلط",
            "المتغير مش موجود",
            "الملف مش موجود",
            "الشبكة مقطوعة"
          ],
          "a": 0
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ما وظيفة try و except؟",
          "o": [
            "التعامل مع الخطأ من غير ما البرنامج يتوقف",
            "تكرار الكود",
            "تعريف دالة",
            "حذف الملف"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الخطأ اللي يحصل لو كتب المستخدم حروف في int؟",
          "o": [
            "ValueError",
            "IndexError",
            "SyntaxError",
            "NameError"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الكتلة اللي بتتنفذ دايماً سواء حصل خطأ أو لأ؟",
          "o": [
            "else",
            "finally",
            "except",
            "raise"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل raise؟",
          "o": [
            "ترفع خطأ بنفسك",
            "تطبع النتيجة",
            "تحذف الدالة",
            "تكرر الكود"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يحدث لو قسمت على صفر؟",
          "o": [
            "ZeroDivisionError",
            "النتيجة صفر",
            "خطأ في الطباعة",
            "لا يحدث شيء"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "متى تنفذ كتلة else في try؟",
          "o": [
            "لو حصل خطأ",
            "لو ما حصلش خطأ",
            "دائماً",
            "أبداً"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ما الخطأ في استخدام except بدون تحديد نوع الخطأ؟",
          "o": [
            "لا يوجد خطأ",
            "يخفي أخطاء غير متوقعة ويصعّب الإصلاح",
            "يسرّع البرنامج",
            "يحذف الدوال"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا يعني SyntaxError؟",
          "o": [
            "الكود مكتوب بشكل غلط",
            "المتغير مش موجود",
            "الملف مش موجود",
            "الشبكة مقطوعة"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "14. الوحدات والمكتبات",
      "explanation": "<h3>استيراد المكتبات</h3><p>المكتبات الجاهزة تعطينا دوال نحتاجها دون أن نكتبها.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">import math</code></td><td>1. يحمّل مكتبة math الرياضية كاملة.</td></tr><tr><td><code dir=\"ltr\">print(math.sqrt(16))</code></td><td>2. يحسب الجذر التربيعي لـ 16، ويطبع 4.0.</td></tr><tr><td><code dir=\"ltr\">from math import pi</code></td><td>3. يستورد قيمة pi فقط من المكتبة.</td></tr><tr><td><code dir=\"ltr\">print(round(pi, 2))</code></td><td>4. يقرّب pi لرقمين عشريين ويطبع 3.14.</td></tr></table><p><strong>الناتج:</strong> 4.0، ثم 3.14</p><h4>تثبيت مكتبة خارجية</h4><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">pip install requests</code></td><td>يُنفَّذ في الترمينال، ويحمّل مكتبة من الإنترنت لتستخدمها في مشروعك.</td></tr></table><div class=\"note\">⚠️ لا تسمي ملفك باسم مكتبة معروفة مثل math.py، عشان ما يحصلش تعارض.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "كيف تستورد مكتبة math؟",
          "o": [
            "include math",
            "import math",
            "using math",
            "require math"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي math.sqrt(9)؟",
          "o": [
            "3",
            "3.0",
            "9",
            "81"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني from random import randint؟",
          "o": [
            "تستورد دالة واحدة من المكتبة مباشرة",
            "تحذف المكتبة",
            "تكتب مكتبة جديدة",
            "تشغل الكود عشوائياً"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الأداة اللي تثبت المكتبات الخارجية؟",
          "o": [
            "pip",
            "npm",
            "git",
            "make"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل datetime؟",
          "o": [
            "تتعامل مع التاريخ والوقت",
            "تشغّل الملفات",
            "ترسم الرسوم",
            "تتصل بالإنترنت"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لو عندك ملف utils.py، كيف تستورد منه؟",
          "o": [
            "import utils",
            "from utils import اسم_الدالة",
            "include utils",
            "load utils"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني الكلمة as في import؟",
          "o": [
            "تعطي المكتبة اسم مستعار",
            "تحذف المكتبة",
            "تستورد نسخة قديمة",
            "لا معنى لها"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الخطأ المتوقع لو المكتبة مش متثبتة؟",
          "o": [
            "ModuleNotFoundError",
            "SyntaxError",
            "TypeError",
            "لا يحدث شيء"
          ],
          "a": 0
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "كيف تستورد مكتبة math؟",
          "o": [
            "include math",
            "import math",
            "using math",
            "require math"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعطي math.sqrt(9)؟",
          "o": [
            "3",
            "3.0",
            "9",
            "81"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني from random import randint؟",
          "o": [
            "تستورد دالة واحدة من المكتبة مباشرة",
            "تحذف المكتبة",
            "تكتب مكتبة جديدة",
            "تشغل الكود عشوائياً"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الأداة اللي تثبت المكتبات الخارجية؟",
          "o": [
            "pip",
            "npm",
            "git",
            "make"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تفعل datetime؟",
          "o": [
            "تتعامل مع التاريخ والوقت",
            "تشغّل الملفات",
            "ترسم الرسوم",
            "تتصل بالإنترنت"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "لو عندك ملف utils.py، كيف تستورد منه؟",
          "o": [
            "import utils",
            "from utils import اسم_الدالة",
            "include utils",
            "load utils"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني الكلمة as في import؟",
          "o": [
            "تعطي المكتبة اسم مستعار",
            "تحذف المكتبة",
            "تستورد نسخة قديمة",
            "لا معنى لها"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الخطأ المتوقع لو المكتبة مش متثبتة؟",
          "o": [
            "ModuleNotFoundError",
            "SyntaxError",
            "TypeError",
            "لا يحدث شيء"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "15. البرمجة الكائنية OOP",
      "explanation": "<h3>الكلاسات والكائنات</h3><p>الكلاس قالب، والكائن نسخة منه ليها بياناتها.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">class منتج:</code></td><td>1. يعرّف قالب اسمه منتج، يصف أي منتج.</td></tr><tr><td><code dir=\"ltr\">    def __init__(self, اسم, سعر):</code></td><td>2. دالة خاصة تتنفذ عند إنشاء كل كائن، وself يشير للكائن نفسه.</td></tr><tr><td><code dir=\"ltr\">        self.اسم = اسم</code></td><td>3. يحفظ الاسم داخل الكائن.</td></tr><tr><td><code dir=\"ltr\">        self.سعر = سعر</code></td><td>4. يحفظ السعر داخل الكائن.</td></tr><tr><td><code dir=\"ltr\">    def وصف(self):</code></td><td>5. دالة داخل الكلاس تعمل على الكائن.</td></tr><tr><td><code dir=\"ltr\">        return f\"{self.اسم} بسعر {self.سعر} جنيه\"</code></td><td>6. ترجع نصاً فيه الاسم والسعر.</td></tr><tr><td><code dir=\"ltr\">تفاح = منتج(\"تفاح\", 5)</code></td><td>7. ينشئ كائناً من الكلاس، باسم تفاح وسعر 5.</td></tr><tr><td><code dir=\"ltr\">print(تفاح.وصف())</code></td><td>8. يستدعي دالة وصف على الكائن، فتطبع: تفاح بسعر 5 جنيه.</td></tr></table><p><strong>الناتج:</strong> تفاح بسعر 5 جنيه</p><div class=\"tip\">💡 كل كائن له بياناته الخاصة، فلو عملت منتج ثاني سعره مختلف، الكائنان ما يتأثروش ببعض.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الكلاس؟",
          "o": [
            "قالب بنعمل منه كائنات",
            "دالة داخل دالة",
            "نوع ملف",
            "قاعدة بيانات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما وظيفة __init__؟",
          "o": [
            "تهيئة الكائن عند إنشائه",
            "حذف الكائن",
            "طباعة الكائن",
            "إنهاء البرنامج"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يمثل self؟",
          "o": [
            "الكائن الحالي نفسه",
            "دالة عامة",
            "متغير عالمي",
            "اسم الكلاس"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني الوراثة؟",
          "o": [
            "كلاس جديد يرث خصائص وأفعال كلاس قديم",
            "حذف الكلاس القديم",
            "نسخ الملف",
            "تشغيل كلاسين مع بعض"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "كيف تنشئ كائن من كلاس سيارة؟",
          "o": [
            "سيارة = new سيارة()",
            "س1 = سيارة(\"x\", 2020)",
            "class سيارة()",
            "سيارة.create()"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني الفكرة object؟",
          "o": [
            "نسخة من الكلاس ليها بياناتها",
            "ملف نصي",
            "دالة عامة",
            "رقم عشوائي"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الفائدة من تقسيم الكود لكلاسات؟",
          "o": [
            "تنظيم الكود وتسهيل إعادة الاستخدام",
            "زيادة الأخطاء",
            "إبطاء البرنامج",
            "تقليل الحروف"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي كلام صحيح عن الوراثة؟",
          "o": [
            "الابن يرث من الأب ويقدر يزوّد عليه",
            "الأب يرث من الابن",
            "لا يمكن الوراثة في Python",
            "كل الكلاسات ترث من بعض تلقائياً وبدون سبب"
          ],
          "a": 0
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ما الكلاس؟",
          "o": [
            "قالب بنعمل منه كائنات",
            "دالة داخل دالة",
            "نوع ملف",
            "قاعدة بيانات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما وظيفة __init__؟",
          "o": [
            "تهيئة الكائن عند إنشائه",
            "حذف الكائن",
            "طباعة الكائن",
            "إنهاء البرنامج"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا يمثل self؟",
          "o": [
            "الكائن الحالي نفسه",
            "دالة عامة",
            "متغير عالمي",
            "اسم الكلاس"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني الوراثة؟",
          "o": [
            "كلاس جديد يرث خصائص وأفعال كلاس قديم",
            "حذف الكلاس القديم",
            "نسخ الملف",
            "تشغيل كلاسين مع بعض"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "كيف تنشئ كائن من كلاس سيارة؟",
          "o": [
            "سيارة = new سيارة()",
            "س1 = سيارة(\"x\", 2020)",
            "class سيارة()",
            "سيارة.create()"
          ],
          "a": 1
        },
        {
          "type": "mcq",
          "q": "ماذا تعني الفكرة object؟",
          "o": [
            "نسخة من الكلاس ليها بياناتها",
            "ملف نصي",
            "دالة عامة",
            "رقم عشوائي"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الفائدة من تقسيم الكود لكلاسات؟",
          "o": [
            "تنظيم الكود وتسهيل إعادة الاستخدام",
            "زيادة الأخطاء",
            "إبطاء البرنامج",
            "تقليل الحروف"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "أي كلام صحيح عن الوراثة؟",
          "o": [
            "الابن يرث من الأب ويقدر يزوّد عليه",
            "الأب يرث من الابن",
            "لا يمكن الوراثة في Python",
            "كل الكلاسات ترث من بعض تلقائياً وبدون سبب"
          ],
          "a": 0
        }
      ]
    },
    {
      "title": "16. مشروع متكامل وأفضل الممارسات",
      "explanation": "<h3>مشروع: فاتورة كشك الأمل</h3><p>نجمع كل اللي اتعلمناه في مشروع صغير: منتجات، ودالة لحساب الإجمالي، وحفظ الفاتورة في ملف.</p><table class=\"lx\"><tr><th>الكود</th><th>اللي بيحصل خطوة بخطوة</th></tr><tr><td><code dir=\"ltr\">منتجات = [(\"تفاح\", 5, 4), (\"خبز\", 3, 2)]</code></td><td>1. قائمة فيها كل منتج بالاسم والسعر والكمية.</td></tr><tr><td><code dir=\"ltr\">def إجمالي_الفاتورة(قائمة):</code></td><td>2. دالة تستقبل القائمة وتحسب الإجمالي.</td></tr><tr><td><code dir=\"ltr\">    مجموع = 0</code></td><td>3. يبدأ المجموع من صفر.</td></tr><tr><td><code dir=\"ltr\">    for اسم, سعر, كمية in قائمة:</code></td><td>4. يمر على كل منتج ويقرأ اسمه وسعره وكميته.</td></tr><tr><td><code dir=\"ltr\">        مجموع += سعر * كمية</code></td><td>5. يضيف سعر المنتج مضروباً في كميته. تفاح 5×4=20، وخبز 3×2=6.</td></tr><tr><td><code dir=\"ltr\">    return مجموع</code></td><td>6. يرجع الإجمالي الكلي.</td></tr><tr><td><code dir=\"ltr\">الإجمالي = إجمالي_الفاتورة(منتجات)</code></td><td>7. يستدعي الدالة، فتُرجع 26 ويتخزن في الإجمالي.</td></tr><tr><td><code dir=\"ltr\">with open(\"فاتورة.txt\", \"w\", encoding=\"utf-8\") as f:</code></td><td>8. يفتح ملف الفاتورة للكتابة.</td></tr><tr><td><code dir=\"ltr\">    f.write(f\"الإجمالي: {الإجمالي} جنيه\")</code></td><td>9. يكتب الإجمالي داخل الملف.</td></tr><tr><td><code dir=\"ltr\">print(f\"تم حفظ الفاتورة. الإجمالي {الإجمالي} جنيه\")</code></td><td>10. يطبع رسالة تأكيد بالإجمالي.</td></tr></table><p><strong>الناتج:</strong> تم حفظ الفاتورة. الإجمالي 26 جنيه</p><div class=\"note\">⚠️ المشروع ده يطبق الدوال والقوائم والحلقات والملفات مع بعض، فحاول تفهم كل سطر قبل ما تنتقل للي بعده.</div>",
      "questions": [
        {
          "type": "mcq",
          "q": "ما الفائدة من حفظ المهام في ملف؟",
          "o": [
            "تفضل موجودة بعد إغلاق البرنامج",
            "تسرّع البرنامج",
            "تحذف المهام",
            "تغيّر الاسم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني json.dump؟",
          "o": [
            "تحويل البيانات لملف JSON",
            "قراءة الكود",
            "إنشاء دالة",
            "إغلاق البرنامج"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ليه نستخدم try حول قراءة الملف؟",
          "o": [
            "عشان الملف ممكن يكون مش موجود",
            "عشان نسرّع القراءة",
            "عشان نحذف الملف",
            "عشان نكتب الاسم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما أفضل تسمية للدالة؟",
          "o": [
            "f1",
            "x",
            "احفظ_المهام",
            "a_b"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ما مبدأ 'كل دالة تعمل حاجة واحدة'؟",
          "o": [
            "تقسيم الكود لأجزاء واضحة ومسؤولية واحدة",
            "كتابة كل الكود في دالة واحدة",
            "تكرار الدالة",
            "حذف التعليقات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ليه نتجنب الأرقام السحرية؟",
          "o": [
            "عشان الكود يكون أوضح وأسهل في التعديل",
            "عشان الأرقام بتبطّئ البرنامج",
            "عشان مش مسموح",
            "عشان هي دايماً غلط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الفائدة من اختبار الكود بمدخلات مختلفة؟",
          "o": [
            "اكتشاف الأخطاء قبل ما الناس تستخدمه",
            "تغيير اسم المتغير",
            "زيادة حجم الملف",
            "حذف المكتبات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الطريقة الأفضل لتتعلم البرمجة فعلاً؟",
          "o": [
            "تحفظ الكود بدون فهم",
            "تبني مشاريع صغيرة وتطورها",
            "تشاهد بس",
            "تنسخ كل الكود"
          ],
          "a": 1
        }
      ],
      "altQuestions": [
        {
          "type": "mcq",
          "q": "ما الفائدة من حفظ المهام في ملف؟",
          "o": [
            "تفضل موجودة بعد إغلاق البرنامج",
            "تسرّع البرنامج",
            "تحذف المهام",
            "تغيّر الاسم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ماذا تعني json.dump؟",
          "o": [
            "تحويل البيانات لملف JSON",
            "قراءة الكود",
            "إنشاء دالة",
            "إغلاق البرنامج"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ليه نستخدم try حول قراءة الملف؟",
          "o": [
            "عشان الملف ممكن يكون مش موجود",
            "عشان نسرّع القراءة",
            "عشان نحذف الملف",
            "عشان نكتب الاسم"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما أفضل تسمية للدالة؟",
          "o": [
            "f1",
            "x",
            "احفظ_المهام",
            "a_b"
          ],
          "a": 2
        },
        {
          "type": "mcq",
          "q": "ما مبدأ 'كل دالة تعمل حاجة واحدة'؟",
          "o": [
            "تقسيم الكود لأجزاء واضحة ومسؤولية واحدة",
            "كتابة كل الكود في دالة واحدة",
            "تكرار الدالة",
            "حذف التعليقات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ليه نتجنب الأرقام السحرية؟",
          "o": [
            "عشان الكود يكون أوضح وأسهل في التعديل",
            "عشان الأرقام بتبطّئ البرنامج",
            "عشان مش مسموح",
            "عشان هي دايماً غلط"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الفائدة من اختبار الكود بمدخلات مختلفة؟",
          "o": [
            "اكتشاف الأخطاء قبل ما الناس تستخدمه",
            "تغيير اسم المتغير",
            "زيادة حجم الملف",
            "حذف المكتبات"
          ],
          "a": 0
        },
        {
          "type": "mcq",
          "q": "ما الطريقة الأفضل لتتعلم البرمجة فعلاً؟",
          "o": [
            "تحفظ الكود بدون فهم",
            "تبني مشاريع صغيرة وتطورها",
            "تشاهد بس",
            "تنسخ كل الكود"
          ],
          "a": 1
        }
      ]
    }
  ]
};
