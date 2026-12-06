const COURSES = {};

COURSES.html = {
  id: "html", name: "HTML", desc: "هيكل صفحات الويب", icon: "🌐", badge: "badge-html",
  levels: [
    {
      title: "مقدمة في HTML وبنية الصفحة",
      explanation: `<h3>ما هي HTML؟</h3><p><strong>ماذا تفعل:</strong> لغة توصيف — بتوصف للمتصفح "هذا عنوان، وهذه فقرة، وهذه صورة". المتصفح يقرأها ويعرضها. <strong>ليست لغة برمجة</strong> (مفيش شروط ولا حلقات).</p><h3>&lt;!DOCTYPE html&gt;</h3><p><strong>ماذا يفعل:</strong> يقول للمتصفح "HTML5 حديثة — اشتغل بالوضع القياسي".</p><p><strong>إذا لم يكن موجوداً:</strong> المتصفح يدخل في "Quirks Mode" — الصناديق تتحسب غلط، بعض خصائص CSS ما تشتغلش، التصميم يبقى مشوّه.</p><h3>&lt;html&gt; ... &lt;/html&gt;</h3><p><strong>ماذا يفعل:</strong> يحوي كل شيء في الصفحة. المتصفح يفهم من &lt;html&gt; إن هذه البداية، ومن &lt;/html&gt; إن هذه النهاية.</p><p><strong>lang="ar" ماذا يفعل:</strong> يقول "المحتوى عربي". النتيجة: قارئ الشاشة يقرأ بنطق عربي، جوجل يفهم الصفحة عربية، المتصفح يختار خط عربي تلقائياً.</p><h3>&lt;head&gt; ... &lt;/head&gt;</h3><p><strong>ماذا يفعل:</strong> يحوي البيانات الوصفية — أشياء لا تظهر للمستخدم لكن المتصفح يقرأها.</p><p><strong>ما الذي المستخدم بيشوفه:</strong> بس عنوان التاب (من title). الباقي مستخبي.</p><h3>&lt;meta charset="UTF-8"&gt;</h3><p><strong>ماذا يفعل:</strong> يقول "الكلام مترمّز بطريقة UTF-8 الذي بتدعم كل اللغات". النتيجة إن العربي يظهر صح.</p><p><strong>إذا لم يكن موجوداً:</strong> العربي ممكن يظهر <code>Ù…Ø±ØØ¨Ø§</code> أو <code>؟؟؟؟</code> (رموز غريبة).</p><h3>&lt;title&gt; ... &lt;/title&gt;</h3><p><strong>ماذا يفعل:</strong> يحدد عنوان الصفحة.</p><p><strong>ما الذي المستخدم بيشوفه:</strong> نص في تبويب المتصفح فوق. وفي نتائج جوجل — العنوان الأزرق.</p><p><strong>لو كتبته في body:</strong> لن يشتغل. لازم في head.</p><h3>&lt;body&gt; ... &lt;/body&gt;</h3><p><strong>ماذا يفعل:</strong> يحوي كل شيء المستخدم بيشوفها — عناوين، فقرات، صور، أزرار.</p><h3>التعليق &lt;!-- --&gt;</h3><p><strong>ماذا يفعل:</strong> المتصفح يتجاهله تماماً. لا يظهر في الصفحة ولا في الكود المرئي.</p><div class="tip">💡 HTML = هيكل، CSS = شكل، JS = حركة</div>`,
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
      explanation: `<h3>&lt;h1&gt; إلى &lt;h6&gt; — العناوين الستة</h3><p><strong>ماذا يفعلون:</strong> يعرضوا النص بحجم كبير، سميك، في سطر لوحده، مع مسافة فوق وتحت.</p><ul><li><strong>&lt;h1&gt;</strong> (32px): أكبر وأهم عنوان — مرة واحدة بس في الصفحة</li><li><strong>&lt;h2&gt;</strong> (24px): عنوان قسم رئيسي</li><li><strong>&lt;h3&gt;</strong> (18.7px): عنوان فرعي</li><li><strong>&lt;h4&gt;</strong> (16px): عنوان أعمق</li><li><strong>&lt;h5&gt;</strong> (13.3px): نادراً</li><li><strong>&lt;h6&gt;</strong> (10.7px): أصغر عنوان</li></ul><h3>&lt;p&gt; — الفقرة</h3><p><strong>ماذا يفعل:</strong> يعرض النص بحجم عادي، في سطر لوحده، مع مسافة فوق وتحت.</p><h3>&lt;strong&gt; vs &lt;b&gt;</h3><p><strong>ماذا يفعلون:</strong> يعرضوا النص عريض. &lt;strong&gt; دلالي (مهم)، &lt;b&gt; شكلي (عريض بس).</p><h3>&lt;em&gt; vs &lt;i&gt;</h3><p><strong>ماذا يفعلون:</strong> يعرضوا النص مائل. &lt;em&gt; دلالي (تأكيد)، &lt;i&gt; شكلي (مصطلح أجنبي).</p><h3>&lt;mark&gt;</h3><p><strong>ماذا يفعل:</strong> يعرض النص بخلفية صفراء (زي الماركر).</p><h3>&lt;del&gt; و &lt;ins&gt;</h3><p><strong>&lt;del&gt;:</strong> مشطوب (محذوف). <strong>&lt;ins&gt;:</strong> تحته خط (مضاف).</p><h3>&lt;sub&gt; و &lt;sup&gt;</h3><p><strong>&lt;sub&gt;:</strong> نص سفلي — H₂O. <strong>&lt;sup&gt;:</strong> نص علوي — mc².</p><h3>&lt;small&gt;</h3><p><strong>ماذا يفعل:</strong> نص صغير (80%). للشروط والحقوق.</p><h3>&lt;br&gt; و &lt;hr&gt;</h3><p><strong>&lt;br&gt;:</strong> سطر جديد داخل نفس الفقرة. <strong>&lt;hr&gt;:</strong> خط أفقي للفصل.</p><div class="tip">💡 strong/em دلالي، b/i شكلي</div>`,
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
      explanation: `<h3>الرابط &lt;a&gt;</h3><p><strong>ماذا يفعل:</strong> يخلي النص أو الصورة قابلة للضغط. لما المستخدم يدوس، المتصفح ينقله لمكان تاني.</p><p><strong>ما الذي المستخدم بيشوفه:</strong> النص أزرق وتحته خط، المؤشر بيتحول لإيد بتشاور.</p><h3>href — الوجهة</h3><ul><li><code>href="https://google.com"</code>: موقع خارجي</li><li><code>href="about.html"</code>: صفحة محلية</li><li><code>href="#section"</code>: قسم في نفس الصفحة</li><li><code>href="mailto:a@b.com"</code>: يفتح البريد</li><li><code>href="tel:+20..."</code>: يفتح الاتصال</li></ul><h3>target</h3><ul><li><code>_self</code>: نفس التاب</li><li><code>_blank</code>: تاب جديد</li></ul><h3>rel="noopener"</h3><p><strong>ماذا يفعل:</strong> حماية أمنية لما تفتح رابط في تاب جديد (لمنع ثغرة tabnabbing).</p><h3>download</h3><p><strong>ماذا يفعل:</strong> بدل ما المتصفح يفتح الملف، بيحمله.</p><h3>الصورة &lt;img&gt;</h3><p><strong>ماذا يفعل:</strong> يعرض صورة. <strong>ذاتي — لا يتقفل.</strong></p><h3>src و alt</h3><p><strong>src:</strong> مسار الصورة. <strong>alt:</strong> نص بديل يظهر لو الصورة غير تحمّلت، ويقرأه قارئ الشاشة.</p><div class="tip">💡 alt دايماً وصفي: "قطة برتقالية" غير "صورة"</div>`,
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
      explanation: `<h3>القائمة غير المرتبة <code>ul</code></h3><p><strong>ماذا تفعل:</strong> بتجمع عناصر من غير ترتيب معين، والعنصر بيتحط جوه <code>li</code>.</p><pre><code>&lt;ul&gt;
  &lt;li&gt;قهوة&lt;/li&gt;
  &lt;li&gt;شاي&lt;/li&gt;
&lt;/ul&gt;</code></pre><h3>القائمة المرتبة <code>ol</code></h3><p><strong>ماذا تفعل:</strong> زي <code>ul</code> بس الأرقام بتتكتب أوتوماتيك. لو تريد تبدأ من رقم معين استخدم <code>start</code>.</p><pre><code>&lt;ol start="3"&gt;
  &lt;li&gt;خطوة تالتة&lt;/li&gt;
  &lt;li&gt;خطوة رابعة&lt;/li&gt;
&lt;/ol&gt;</code></pre><h3>القوائم المتداخلة</h3><p>يمكنك تحط قائمة جوه <code>li</code>. الـ <code>ul</code> الداخلية لازم تكون جوه <code>li</code> الذي فوقها، غير جنبها.</p><div class="note">⚠️ <code>li</code> لازم يكون مباشرة جوه <code>ul</code> أو <code>ol</code>. لو حطيته جوه <code>div</code> مباشرة المتصفح لن يعرضه زي القائمة.</div><div class="tip">💡 استخدم القوائم للأشياء الذي فعلاً عناصر متجمعة: قايمة منتجات، خطوات، روابط تنقل.</div>`,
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
      explanation: `<h3>الجدول <code>table</code></h3><p><strong>ماذا يفعل:</strong> بيعرض بيانات في صفوف وأعمدة. كل صف <code>tr</code>، والخلية العادية <code>td</code>، وخلية العنوان <code>th</code>.</p><pre><code>&lt;table&gt;
  &lt;thead&gt;
    &lt;tr&gt;&lt;th&gt;الاسم&lt;/th&gt;&lt;th&gt;السعر&lt;/th&gt;&lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tbody&gt;
    &lt;tr&gt;&lt;td&gt;قهوة&lt;/td&gt;&lt;td&gt;20&lt;/td&gt;&lt;/tr&gt;
  &lt;/tbody&gt;
&lt;/table&gt;</code></pre><h3>دمج الخلايا</h3><p><code>colspan</code> بيخلي الخلية تمتد على كذا عمود، و<code>rowspan</code> بيمددها على كذا صف.</p><pre><code>&lt;td colspan="2"&gt;إجمالي&lt;/td&gt;</code></pre><h3>عنوان الجدول</h3><p><code>caption</code> بيكون عنوان للجدول، ولازم يكون أول عنصر جوه <code>table</code>.</p><div class="note">⚠️ الجداول للبيانات بس. ما تستخدمهاش لكي تترتب بيها الصفحة (layout)، هذا عمل CSS.</div>`,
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
      explanation: `<h3>&lt;form&gt; — الحاوية</h3><p><strong>ماذا يفعل:</strong> يجمع كل حقول الإدخال في مكان واحد.</p><ul><li><code>action</code>: URL الإرسال</li><li><code>method</code>: GET (في الرابط) / POST (في الـ body)</li></ul><h3>&lt;input&gt; — أهم عنصر</h3><p><strong>ماذا يفعل:</strong> يعرض حقل إدخال (ذاتي). النوع بـ type:</p><ul><li><code>text</code>: نص</li><li><code>password</code>: كلمة سر (نقاط)</li><li><code>email</code>: إيميل (يتحقق تلقائياً)</li><li><code>checkbox</code>: مربع اختيار (متعدد)</li><li><code>radio</code>: اختيار واحد</li><li><code>submit</code>: زر إرسال</li></ul><h3>خصائص مهمة</h3><ul><li><code>name</code>: مفتاح البيانات</li><li><code>placeholder</code>: نص إرشاهذه رمادي</li><li><code>required</code>: إلزامي</li></ul><h3>عناصر أخرى</h3><ul><li><code>&lt;textarea&gt;</code>: نص طويل (غير ذاتي)</li><li><code>&lt;select&gt;</code>+<code>&lt;option&gt;</code>: قائمة منسدلة</li><li><code>&lt;label for="id"&gt;</code>: ربط التسمية بالحقل</li></ul>`,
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
      explanation: `<h3>ليه نستخدم الوسوم الدلالية؟</h3><p><strong>ماذا تفعل:</strong> بتوصف دور كل جزء في الصفحة بدل ما كل شيء تبقى <code>div</code>. المتصفحات وقارئات الشاشة وجوجل بيفهموا الصفحة أحسن.</p><h3>أهم الوسوم</h3><ul><li><code>header</code>: الجزء العلوي (لوجو، عنوان).</li><li><code>nav</code>: قايمة التنقل بين الصفحات.</li><li><code>main</code>: المحتوى الأساسي، ويفضل يكون مرة واحدة بس في الصفحة.</li><li><code>article</code>: محتوى مستقل زي مقال أو منشور.</li><li><code>section</code>: قسم له عنوان داخل الصفحة.</li><li><code>aside</code>: محتوى جانبي مرتبط بالمحتوى الأساسي.</li><li><code>footer</code>: الجزء السفلي (حقوق، روابط).</li></ul><pre><code>&lt;header&gt;&lt;nav&gt;...&lt;/nav&gt;&lt;/header&gt;
&lt;main&gt;
  &lt;article&gt;&lt;h2&gt;عنوان المقال&lt;/h2&gt;&lt;/article&gt;
&lt;/main&gt;
&lt;footer&gt;...&lt;/footer&gt;</code></pre><div class="tip">💡 الوسوم هذه لا تغيّر شكل الصفحة لوحدها. الشكل بييجي من CSS، والوسوم بتدّيك المعنى.</div>`,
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
      explanation: `<h3>الصور <code>img</code></h3><p>لازم يكون عندها <code>src</code> (المسار) و<code>alt</code> (وصف للصورة). الـ <code>alt</code> يُقرأ لقارئ الشاشة، ولو الصورة اتكسرت بيظهر بدلها.</p><pre><code>&lt;img src="qahwa.jpg" alt="كوباية قهوة على الترابيزة"&gt;</code></pre><h3>الفيديو والصوت</h3><p><code>controls</code> بيظهر أزرار التشغيل. <code>autoplay</code> وحهذا لن يشتغل غالباً إلا لو معاه <code>muted</code>.</p><pre><code>&lt;video controls width="400"&gt;
  &lt;source src="clip.mp4" type="video/mp4"&gt;
&lt;/video&gt;
&lt;audio controls src="song.mp3"&gt;&lt;/audio&gt;</code></pre><h3>الـ iframe</h3><p>يُضمِّن صفحة تانية أو فيديو من موقع تاني جوه صفحتك.</p><div class="note">⚠️ غير كل المواقع بتسمح تتضمن في iframe. ولو الـ <code>src</code> غلط هتشوف مساحة فاضية.</div>`,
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
      explanation: `<h3>وسوم <code>meta</code> المهمة</h3><ul><li><code>charset="UTF-8"</code>: لكي الحروف العربية تظهر صح.</li><li><code>viewport</code>: بيخلي الصفحة تتعرض على الموبايل بعرض الشاشة.</li><li><code>description</code>: وصف قصير للصفحة، بيظهر في نتايج البحث.</li></ul><pre><code>&lt;meta charset="UTF-8"&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
&lt;meta name="description" content="دورة تعلم HTML للمبتدئين"&gt;</code></pre><h3>ربط الملفات الخارجية</h3><p><code>link</code> بيربط ملف CSS، و<code>script</code> بيربط ملف JS. الأحسن إن الـ script يتحط في آخر <code>body</code>، أو يتكتب بـ <code>defer</code>.</p><pre><code>&lt;link rel="stylesheet" href="style.css"&gt;
&lt;script src="app.js" defer&gt;&lt;/script&gt;</code></pre><div class="tip">💡 الـ <code>title</code> بيظهر في تبويب المتصفح، والـ <code>viewport</code> من غيره الموبايل هيعرض الصفحة مصغّرة.</div>`,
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
      explanation: `<h3>وسوم تفاعلية جاهزة</h3><p>HTML5 فيه وسوم بتعمل تفاعل من غير JavaScript:</p><pre><code>&lt;details&gt;
  &lt;summary&gt;اضغط لكي تشوف المزيد&lt;/summary&gt;
  &lt;p&gt;المحتوى هنا.&lt;/p&gt;
&lt;/details&gt;

&lt;progress value="70" max="100"&gt;70%&lt;/progress&gt;</code></pre><h3>الـ canvas</h3><p>مساحة رسم بنرسم فيها بالـ JavaScript. لازم تحدد الـ <code>width</code> والـ <code>height</code> في الوسم نفسه، غير في CSS.</p><h3>الـ dialog</h3><p>نافذة حوار مدمجة، بتتفتح بـ JavaScript عن طريق <code>showModal()</code>.</p><div class="note">⚠️ الـ APIs هذه بتحتاج JavaScript لكي تشتغل صح، والوسوم البسيطة زي details وprogress لوحدها تعمل.</div>`,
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
  id: "css", name: "CSS", desc: "تنسيق وتصميم", icon: "🎨", badge: "badge-css",
  levels: [
    {
      title: "مقدمة وأساسيات CSS",
      explanation: `<h3>ما هي CSS؟</h3><p><strong>ماذا تفعل:</strong> لغة تنسيق تحدد شكل عناصر HTML — الألوان، الأحجام، المسافات، المواقع. HTML = هيكل، CSS = شكل.</p><h3>صيغة القاعدة</h3><pre><code>selector {
  property: value;
}</code></pre><p><strong>ماذا يفعل:</strong> كل شيء بين { } تُطبق على العناصر الذي الـ selector بيشاور عليها.</p><h3>طرق الإضافة الثلاثة</h3><ul><li><strong>Inline</strong> (داخل الوسم): <code>&lt;h1 style="color: red;"&gt;</code> — بيأثر على عنصر واحد بس، غير مستحسن.</li><li><strong>Internal</strong> (في head): <code>&lt;style&gt; h1 { color: red; } &lt;/style&gt;</code> — لصفحة واحدة.</li><li><strong>External</strong> (ملف .css + link): <code>&lt;link rel="stylesheet" href="style.css"&gt;</code> — <strong>الأفضل</strong> لأنه منفصل ويُحفظ في الكاش.</li></ul><h3>المحددات (Selectors)</h3><ul><li><code>h1</code>: كل عناصر h1</li><li><code>.class</code>: عناصر بـ class معين</li><li><code>#id</code>: عنصر واحد بـ id معين</li><li><code>*</code>: كل العناصر</li><li><code>h1, h2</code>: مجموعة (h1 و h2 مع بعض)</li><li><code>div p</code>: p جوه div (أي عمق)</li><li><code>div > p</code>: p ابن مباشر لـ div</li></ul><h3>الأولوية (Specificity)</h3><p><strong>لما يكون فيه تعارض — مين يكسب:</strong></p><ul><li>Inline (1000 نقطة) — الأعلى</li><li>ID (100 نقطة)</li><li>Class (10 نقاط)</li><li>Element (1 نقطة) — الأقل</li></ul><div class="tip">💡 استخدم .class دايماً، ID للعناصر الفريدة بس</div>`,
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
      explanation: `<h3>5 أنظمة للألوان</h3><ul><li><strong>أسماء</strong>: <code>red</code>, <code>blue</code> — بسيطة، لكن محدودة (140 اسم).</li><li><strong>Hex</strong>: <code>#ff0000</code> — 6 خانات (RRGGBB)، ممكن تختصر لـ 3 لو مكررة <code>#f00</code>.</li><li><strong>RGB</strong>: <code>rgb(255, 0, 0)</code> — كل قيمة 0-255.</li><li><strong>RGBA</strong>: <code>rgba(255, 0, 0, 0.5)</code> — الرابعة شفافية 0-1.</li><li><strong>HSL</strong>: <code>hsl(0, 100%, 50%)</code> — Hue (0-360)، Saturation %، Lightness %.</li></ul><h3>color — لون النص</h3><p><strong>ماذا يفعل:</strong> يغير لون النص بس (غير الخلفية).</p><h3>background-color — لون الخلفية</h3><p><strong>ماذا يفعل:</strong> يغير لون الخلفية ورا المحتوى.</p><h3>background-image</h3><p><strong>ماذا يفعل:</strong> يحط صورة كخلفية. <code>url('bg.jpg')</code>.</p><h3>background-size</h3><ul><li><code>cover</code>: يغطي كامل المساحة، ممكن يقطع أطراف الصورة.</li><li><code>contain</code>: يظهر كل الصورة، ممكن يبقى فراغ.</li></ul><h3>background-repeat</h3><ul><li><code>no-repeat</code>: مرة واحدة.</li><li><code>repeat-x</code> / <code>repeat-y</code>: اتجاه واحد بس.</li></ul><h3>التدرجات</h3><ul><li><strong>linear-gradient</strong>: تدرج خطي.</li><li><strong>radial-gradient</strong>: تدرج دائري من المركز.</li></ul><div class="tip">💡 cover للصور الخلفية، contain للصور الذي تحتاج إلى تشوفها كلها</div>`,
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
      explanation: `<h3>font-family — نوع الخط</h3><p><strong>ماذا يفعل:</strong> يحدد نوع الخط للنص.</p><p><strong>قاعدة مهمة:</strong> دايماً اكتب احتياطي — <code>'Cairo', Tahoma, sans-serif</code>.</p><h3>font-size — الحجم</h3><p><strong>ماذا يفعل:</strong> يحدد حجم النص.</p><p><strong>الوحدات:</strong></p><ul><li><code>px</code>: ثابت (16px).</li><li><code>em</code>: نسبة لحجم الأب (1.5em = 24px لو الأب 16).</li><li><code>rem</code>: نسبة لحجم الجذر (1rem = 16px دايماً) — <strong>الأفضل</strong>.</li></ul><h3>font-weight — السماكة</h3><p><strong>ماذا يفعل:</strong> يحدد تخانة الخط (100-900). <code>bold</code> = 700.</p><h3>line-height — ارتفاع السطر</h3><p><strong>ماذا يفعل:</strong> المسافة بين السطور. 1.5 - 1.7 للنصوص العادية.</p><h3>letter-spacing</h3><p><strong>ماذا يفعل:</strong> المسافة بين الحروف.</p><h3>text-align — المحاذاة</h3><ul><li><code>right</code>: لليمين (للعربي).</li><li><code>center</code>: وسط.</li><li><code>justify</code>: للجانبين.</li></ul><h3>text-decoration — الزخرفة</h3><ul><li><code>underline</code>: تحته خط.</li><li><code>line-through</code>: مشطوب.</li><li><code>none</code>: بدون (لإزالة خط الروابط).</li></ul><div class="tip">💡 استخدم rem للخطوط، line-height: 1.5 للنصوص</div>`,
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
      explanation: `<h3>كل عنصر HTML هو صندوق</h3><p>Box Model = كيف أبعاد الصندوق بتتحسب. من الداخل للخارج:</p><ol><li><strong>Content</strong>: المحتوى.</li><li><strong>Padding</strong>: حشو داخلي.</li><li><strong>Border</strong>: الحدود.</li><li><strong>Margin</strong>: هامش خارجي.</li></ol><h3>padding</h3><p><strong>ماذا يفعل:</strong> مسافة جوه العنصر، بين المحتوى والحدود.</p><ul><li><code>padding: 10px 20px</code> — عموهذه أفقي.</li></ul><h3>margin</h3><p><strong>ماذا يفعل:</strong> مسافة خارج العنصر، بينه وبين الجيران.</p><p><strong>Trick مشهور:</strong> <code>margin: 0 auto</code> — توسيط أفقي.</p><h3>border</h3><p><strong>ماذا يفعل:</strong> خط حوالين العنصر.</p><p><strong>الصيغة:</strong> <code>border: 2px solid #333</code> (عرض نمط لون).</p><p><strong>الأنماط:</strong> solid, dashed, dotted, double, none.</p><p><strong>border-radius:</strong> دوائر الزوايا (50% = دائرة لو مربع).</p><h3>box-sizing — أهم خاصية</h3><p><strong>ماذا يفعل:</strong> يحدد كيف العرض يتحسب. <code>border-box</code> يخلي العرض يشمل padding والحدود. دايماً استخدمه.</p><pre><code>* { box-sizing: border-box; }</code></pre><div class="tip">💡 دايماً box-sizing: border-box — يوفر وجع دماغ</div>`,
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
      explanation: `<h3>display</h3><p><strong>ماذا يفعل:</strong> يحدد كيف العنصر يظهر في التخطيط.</p><h3>block</h3><p>عرض كامل، سطر جديد. يقبل أبعاد.</p><h3>inline</h3><p>بحجم المحتوى، نفس السطر. لا يقبل أبعاد.</p><h3>inline-block</h3><p>يجمع الاتنين — نفس السطر + يقبل أبعاد.</p><h3>none</h3><p><strong>ماذا يفعل:</strong> يخفي العنصر <strong>تماماً</strong> — لا ياخد مساحة.</p><p><strong>الفرق عن visibility: hidden:</strong> visibility بيخفي لكن بيحتفظ بالمساحة.</p><h3>overflow</h3><p><strong>ماذا يفعل:</strong> يحدد ما يحصل لو المحتوى أكبر من العنصر.</p><ul><li><code>visible</code> (افتراضي).</li><li><code>hidden</code>: يقطع.</li><li><code>scroll</code>: شريط دايماً.</li><li><code>auto</code>: شريط لو تحتاج إلى.</li></ul><h3>aspect-ratio</h3><p>نسبة العرض للارتفاع (16/9 للفيديو).</p><div class="tip">💡 max-width أفضل من width ثابت للتجاوب</div>`,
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
      explanation: `<h3>أنواع <code>position</code></h3><ul><li><code>static</code>: الافتراضي، العنصر في مكانه الطبيعي.</li><li><code>relative</code>: بيتحرك من مكانه الطبيعي، والمساحة الأصلية بتفضل محجوزة.</li><li><code>absolute</code>: بيتحدد مكانه بالنسبة لأقرب أب ليه <code>position</code> غير static.</li><li><code>fixed</code>: ثابت على الشاشة وبيفضل فيه وإنت بتنزل.</li><li><code>sticky</code>: بيتصرف زي العاهذه لحد ما توصل لنقطة معينة في السكرول، ثم يتثبت.</li></ul><pre><code>.card { position: relative; }
.badge { position: absolute; top: 8px; right: 8px; }</code></pre><h3><code>z-index</code></h3><p>بيحدد أي عنصر يبان فوق التاني. يعمل بس مع العناصر الذي ليها <code>position</code> غير static.</p><div class="note">⚠️ لو <code>z-index</code> مايعملش، غالباً العنصر غير positioned.</div>`,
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
      explanation: `<h3>تفعيل الـ Flexbox</h3><p>بتحط <code>display: flex</code> على الأب، وكل الأبناء بيترتبوا جنب بعض تلقائياً.</p><pre><code>.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}</code></pre><h3>الخصائص المهمة</h3><ul><li><code>justify-content</code>: الترتيب على المحور الأفقي (في الغالب).</li><li><code>align-items</code>: الترتيب على المحور الرأسي.</li><li><code>flex-direction</code>: <code>row</code> أو <code>column</code>.</li><li><code>flex-wrap: wrap</code>: العناصر تنزل لسطر جديد لو المساحة ضاقت.</li><li><code>gap</code>: المسافة بين الأبناء.</li><li><code>flex: 1</code> على ابن: ياخد المساحة الفاضية.</li></ul><div class="tip">💡 في الصفحات العربية (RTL) الترتيب يبدأ من اليمين، فـ <code>row</code> يبدأ من اليمين تلقائياً.</div>`,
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
      explanation: `<h3>تفعيل الـ Grid</h3><p>الـ Grid بيقسم الأب لصفوف وأعمدة. مناسب للتخطيط الكامل للصفحة أو لشبكة كروت.</p><pre><code>.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}</code></pre><h3>الخصائص المهمة</h3><ul><li><code>grid-template-columns</code>: عدد الأعمدة وعرضهم. <code>1fr</code> أي جزء من المساحة المتاحة.</li><li><code>grid-template-rows</code>: الصفوف.</li><li><code>grid-column: span 2</code>: الابن ياخد عمودين.</li><li><code>repeat(auto-fit, minmax(200px, 1fr))</code>: بيتكيف مع عرض الشاشة لوحده.</li></ul><div class="tip">💡 الـ Flexbox للترتيب في اتجاه واحد، والـ Grid للترتيب في صفوف وأعمدة مع بعض.</div>`,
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
      explanation: `<h3>transition</h3><p><strong>ماذا يفعل:</strong> بيخلي التغيير يحصل بالتدريج بدل ما يكون فوري.</p><pre><code>transition: property duration timing-function delay;</code></pre><h3>transform</h3><p><strong>ماذا يفعل:</strong> يغير شكل العنصر بدون ما يأثر على التخطيط.</p><ul><li><code>translate(x, y)</code>: تحريك.</li><li><code>scale(n)</code>: تكبير/تصغير.</li><li><code>rotate(deg)</code>: دوران.</li></ul><h3>@keyframes</h3><p>تعريف حركة بأسماء.</p><h3>animation</h3><p>تطبيق الحركة (اسم، مدة، تكرار).</p><h3>Pseudo-classes</h3><ul><li><code>:hover</code>: تحويم.</li><li><code>:focus</code>: تركيز.</li><li><code>:nth-child(odd/even)</code>: فردي/زوجي.</li></ul><h3>Pseudo-elements</h3><p><code>::before</code> و <code>::after</code> — يحتاجان <code>content</code>.</p><div class="tip">💡 transition للتغييرات البسيطة، animation للحركات المعقدة</div>`,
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
      explanation: `<h3>ما هو الـ Media Query؟</h3><p>قاعدة بتقول: "لو الشاشة بالعرض ده، طبّق الستايل ده".</p><pre><code>.menu { display: flex; }

@media (max-width: 768px) {
  .menu { display: block; }
}</code></pre><h3>الأسلوب الأحسن: Mobile First</h3><p>ابدأ بستايل الموبايل، ثم زوّد للشاشات الكبيرة بـ <code>min-width</code>.</p><pre><code>.cards { grid-template-columns: 1fr; }

@media (min-width: 768px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}</code></pre><div class="note">⚠️ من غير <code>meta viewport</code> في الـ head، الموبايل هيعرض الصفحة كأنها شاشة كمبيوتر مصغّرة، والـ Media Queries غير هتشتغل صح.</div>`,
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
  id: "js", name: "JavaScript", desc: "لغة برمجة الويب", icon: "⚡", badge: "badge-js",
  levels: [
    {
      title: "مقدمة في JavaScript",
      explanation: `<h3>ما هي JavaScript؟</h3><p><strong>ماذا تفعل:</strong> لغة <strong>برمجة</strong> (غير توصيف) — تضيف <strong>المنطق والتفاعل</strong> للصفحة. تعمل في المتصفح وأيضاً على السيرفر (Node.js).</p><h3>الفرق بين الثلاثة</h3><ul><li>HTML: الهيكل (ما الموجود).</li><li>CSS: الشكل (كيف يظهر).</li><li>JS: الحركة (كيف يتفاعل — أزرار، اختبارات، حسابات).</li></ul><h3>طرق الإضافة</h3><ul><li><code>&lt;script src="app.js"&gt;&lt;/script&gt;</code>: <strong>خارجي</strong> — الأفضل (منفصل، يتحفظ في الكاش).</li><li><code>&lt;script&gt;...&lt;/script&gt;</code>: داخلي.</li><li><code>defer</code>: يأجل تنفيذ JS لحد ما HTML يخلص تحميل. الصفحة تظهر أسرع.</li></ul><h3>console.log</h3><p><strong>ماذا يفعل:</strong> يطبع أي قيمة في <strong>Console</strong> (أدوات المطور F12). المستخدم <strong>لا يشوفها</strong> في الصفحة — للمطورين بس.</p><h3>alert</h3><p><strong>ماذا يفعل:</strong> يفتح نافذة منبثقة في وسط الشاشة فيها النص، ولازم المستخدم يدوس OK لكي يقفلها.</p><h3>المتغيرات</h3><ul><li><strong>let</strong>: متغير يمكن تغييره.</li><li><strong>const</strong>: ثابت لا يتغير (الأفضل).</li><li><strong>var</strong>: قديم (تجنبه).</li></ul><div class="tip">💡 استخدم const افتراضياً، let لو تحتاج إلى تغيير</div>`,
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
      explanation: `<h3>الأنواع الأساسية</h3><ul><li><strong>Number</strong>: أعداد — <code>5</code>, <code>3.14</code>.</li><li><strong>String</strong>: نصوص — <code>"أحمد"</code>.</li><li><strong>Boolean</strong>: <code>true</code> أو <code>false</code>.</li><li><strong>Undefined</strong>: متغير بدون قيمة.</li><li><strong>Null</strong>: قيمة فاضية عمداً.</li><li><strong>Object</strong> و <strong>Array</strong>.</li></ul><h3>العمليات الحسابية</h3><pre><code>5 + 3;    // 8
17 % 5;   // 2 (باقي القسمة)
2 ** 3;   // 8 (أس)</code></pre><h3>⚠️ فخ + مع النصوص</h3><p><strong>القاعدة:</strong> لو <strong>طرف واحد نص</strong>، الناتج <strong>نص</strong> (بيتم دمج غير جمع).</p><pre><code>"5" + 3;    // "53"</code></pre><h3>المقارنة</h3><p><strong>===</strong> (مساواة صارمة): يقارن <strong>قيمة + نوع</strong>. <strong>الأفضل دايماً.</strong></p><p><strong>==</strong> (مساواة بالقيمة): بيعمل تحويل تلقائي — ممكن يعمل مشاكل.</p><pre><code>5 == "5";   // true
5 === "5";  // false</code></pre><h3>العمليات المنطقية</h3><ul><li><code>&amp;&amp;</code> (AND): لازم الاتنين.</li><li><code>||</code> (OR): واحد كفاية.</li><li><code>!</code> (NOT): يعكس.</li></ul><h3>Template Literal</h3><p>نص يدعم إدراج متغيرات بـ <code>\${}</code>.</p><pre><code>let name = "أحمد";
let msg = \`أهلاً \${name}\`;</code></pre><div class="tip">💡 استخدم === و !== دايماً</div>`,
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
      explanation: `<h3>if / else</h3><p>بيشغّل كود لو الشرط صح، وغير هكذا بيشغّل البديل.</p><pre><code>let age = 18;
if (age &gt;= 18) {
  console.log("مسموح");
} else if (age &gt;= 12) {
  console.log("بموافقة");
} else {
  console.log("ممنوع");
}</code></pre><h3>المقارنة</h3><p>استخدم <code>===</code> (مقارنة قيمة ونوع) بدل <code>==</code>. مثال: <code>"5" == 5</code> بيرجع true، لكن <code>"5" === 5</code> بيرجع false.</p><h3>switch والـ ternary</h3><pre><code>const msg = age &gt;= 18 ? "كبير" : "صغير";</code></pre><div class="note">⚠️ القيم الذي بتعتبر false في JS: <code>0</code> و<code>""</code> و<code>null</code> و<code>undefined</code> و<code>NaN</code> و<code>false</code>. أي قيمة تانية true.</div>`,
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
      explanation: `<h3>حلقة <code>for</code></h3><p>بتكرر الكود عدد معين من المرات.</p><pre><code>for (let i = 0; i &lt; 3; i++) {
  console.log(i); // 0 ثم 1 ثم 2
}</code></pre><h3>حلقة <code>while</code></h3><p>بتفضل تكرر طالما الشرط صح.</p><pre><code>let n = 0;
while (n &lt; 3) {
  n++;
}</code></pre><h3><code>for...of</code> و<code>for...in</code></h3><ul><li><code>for...of</code>: بتمر على قيم المصفوفة.</li><li><code>for...in</code>: بتمر على المفاتيح في الكائن.</li></ul><pre><code>for (const fruit of ["تفاح", "موز"]) {
  console.log(fruit);
}</code></pre><div class="note">⚠️ لو الشرط مابيوصلش لـ false أبداً، الحلقة هتفضل يعملة وتهنّج الصفحة. دايماً اتأكد إن في شيء بتقرب من نهاية الحلقة.</div>`,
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
      explanation: `<h3>تعريف الدالة</h3><p>الدالة بتجمع كود بيتعمل أكتر من مرة، وممكن تاخد قيم (parameters) وترجع نتيجة (return).</p><pre><code>function add(a, b) {
  return a + b;
}
console.log(add(2, 3)); // 5</code></pre><h3>Arrow Function</h3><pre><code>const double = (n) =&gt; n * 2;</code></pre><h3>قيم افتراضية</h3><pre><code>function greet(name = "ضيف") {
  return "أهلاً " + name;
}</code></pre><div class="note">⚠️ لو نسيت <code>return</code>، الدالة بترجع <code>undefined</code>، والنتيجة هتبقى فاضية.</div><div class="tip">💡 الدالة الذي بتعمل شيء واحدة بس وبتسمّي نفسها صح، أسهل في الفهم والتجربة.</div>`,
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
      explanation: `<h3>إضافة وحذف</h3><pre><code>const list = [1, 2];
list.push(3);     // في الآخر
list.pop();       // يحذف الأخير
list.unshift(0);  // في الأول
list.shift();     // يحذف الأول</code></pre><h3>أهم الدوال</h3><ul><li><code>map</code>: بيرجع مصفوفة جديدة بعد تحويل كل عنصر.</li><li><code>filter</code>: بيرجع العناصر الذي بتحقق شرط.</li><li><code>find</code>: بيرجع أول عنصر يحقق الشرط.</li><li><code>includes</code>: بيقول هل العنصر موجود.</li></ul><pre><code>const nums = [1, 2, 3, 4];
const doubled = nums.map((n) =&gt; n * 2);      // [2, 4, 6, 8]
const even = nums.filter((n) =&gt; n % 2 === 0); // [2, 4]</code></pre><div class="note">⚠️ <code>slice</code> مابيغيرش المصفوفة الأصلية، لكن <code>splice</code> بيغيّرها.</div>`,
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
      explanation: `<h3>إنشاء كائن والوصول لقيمه</h3><pre><code>const user = { name: "أحمد", age: 25 };
console.log(user.name);      // الوصول بالنقطة
console.log(user["age"]);    // الوصول بالأقواس</code></pre><h3>Destructuring والنسخ</h3><pre><code>const { name, age } = user;   // يستخرج القيم
const copy = { ...user, age: 26 }; // نسخة مع تعديل</code></pre><h3>التكرار على الكائن</h3><pre><code>Object.keys(user);    // ["name", "age"]
Object.entries(user); // [["name", "أحمد"], ["age", 25]]</code></pre><div class="note">⚠️ <code>const</code> مع الكائن بيمنع إعادة تعيين المتغير، لكن محتويات الكائن نفسه يمكنك تتغير.</div>`,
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
      explanation: `<h3>اختيار العناصر</h3><pre><code>const title = document.querySelector("h1");
const items = document.querySelectorAll(".item"); // قايمة</code></pre><h3>تغيير المحتوى والشكل</h3><pre><code>title.textContent = "عنوان جديد";
title.classList.add("active");
title.classList.toggle("hidden");</code></pre><h3>الأحداث وإنشاء عناصر</h3><pre><code>const btn = document.querySelector("button");
btn.addEventListener("click", () =&gt; {
  const p = document.createElement("p");
  p.textContent = "تم الضغط";
  document.body.appendChild(p);
});</code></pre><div class="note">⚠️ <code>textContent</code> أأمن من <code>innerHTML</code> لو المحتوى جاي من المستخدم، لأن <code>innerHTML</code> ممكن يتنفّذ فيه كود.</div><div class="tip">💡 لو الكود يعمل على عنصر بعد غير موجود، اتأكد إن الـ script بيتحمّل بعد الـ HTML (أو استخدم <code>defer</code>).</div>`,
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
      explanation: `<h3><code>let</code> و<code>const</code></h3><p>استخدم <code>const</code> افتراضياً، و<code>let</code> لو القيمة هتتغير. ابعد عن <code>var</code>.</p><h3>Template Literals</h3><pre><code>const name = "سارة";
const msg = &#96;أهلاً $&#123;name}، إزيك؟&#96;;</code></pre><h3>Destructuring والـ Spread</h3><pre><code>const [first, ...rest] = [1, 2, 3]; // first=1, rest=[2,3]
const merged = [...rest, 4];       // [2,3,4]</code></pre><h3>Optional Chaining و Nullish</h3><pre><code>const city = user?.address?.city;  // لن يتعب لو address فاضي
const name2 = input ?? "افتراضي";   // يعمل لو input = null أو undefined</code></pre><h3>Modules</h3><pre><code>// utils.js
export function add(a, b) { return a + b; }
// main.js
import { add } from "./utils.js";</code></pre><div class="note">⚠️ <code>??</code> بيتعامل بس مع <code>null</code> و<code>undefined</code>، غير مع <code>0</code> أو <code>""</code>. لكي هكذا <code>||</code> بيختلف.</div>`,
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
      explanation: `<h3>الـ Promise</h3><p>وعد بقيمة هتيجي بعد ذلك. ليها 3 حالات: pending (مستنية)، fulfilled (نجحت)، rejected (فشلت).</p><pre><code>const p = new Promise((resolve, reject) =&gt; {
  setTimeout(() =&gt; resolve("تم"), 1000);
});
p.then((v) =&gt; console.log(v))
 .catch((err) =&gt; console.error(err))
 .finally(() =&gt; console.log("خلص"));</code></pre><h3>async / await</h3><p>شكل أوضح للتعامل مع الـ Promise. <code>await</code> لازم يكون جوه دالة <code>async</code>.</p><pre><code>async function load() {
  try {
    const res = await fetch("data.json");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("فشل التحميل", err);
  }
}</code></pre><h3>تشغيل أكتر من شيء مع بعض</h3><pre><code>const [a, b] = await Promise.all([fetchA(), fetchB()]);</code></pre><div class="note">⚠️ الدالة <code>async</code> دايماً بترجع Promise، فلو نسيت <code>await</code> هتاخد Promise غير القيمة.</div>`,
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
