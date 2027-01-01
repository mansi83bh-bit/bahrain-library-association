
(function(){
  "use strict";
  var $ = function(s, c){ return (c||document).querySelector(s); };
  var $$ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- auto counts: files / recordings / resources only ----------
     Every displayed item count is derived from the actual items
     (recording cards, resource entries, paper entries), never typed
     by hand, so adding an item raises the count by itself.
     News and events intentionally show no count (Aqeel, 23 Dec 2026). */
  function countLabel(n, one, two, few, many){
    if(n === 1) return one;
    if(n === 2) return two;
    return n + " " + (n >= 3 && n <= 10 ? few : many);
  }
  var recCountEl = $("#recCount");
  if(recCountEl) recCountEl.textContent =
    countLabel($$(".rec").length, "تسجيل واحد", "تسجيلان", "تسجيلات", "تسجيلًا");

  /* ---------- toast ---------- */
  var toast = $("#toast"), toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 3600);
  }
  $$("[data-soon]").forEach(function(b){
    b.addEventListener("click", function(){ showToast("صفحة تجريبية في النموذج الأولي — تُبنى كاملة في النسخة النهائية."); });
  });

  /* ---------- data ---------- */
  var resources = [
    {kind:"study", kindLabel:"أعمال مؤتمر", id:"afli37", img:"assets/resources/afli37-cover.svg", title:"الحضور العلمي البحريني في مؤتمر اعلم 37", desc:"مجموعة الأوراق العلمية لأعضاء الجمعية البحرينية للمكتبات والمعلومات والأرشيف، المقدمة في المؤتمر السنوي السابع والثلاثين للاتحاد العربي للمكتبات والمعلومات «اعلم» بالرباط (30 نوفمبر – 2 ديسمبر 2026)، تحت عنوان «حوكمة المستقبل الرقمي لمؤسسات المعلومات والأرشيفات: التقنيات الذكية والتحولات الاستراتيجية». يضم العمل {papers}، وكل ورقة متاحة أيضًا.", meta:"PDF · 184 صفحة · 2026", pdf:"assets/resources/afli37/afli37-full.part1.b64,assets/resources/afli37/afli37-full.part2.b64,assets/resources/afli37/afli37-full.part3.b64,assets/resources/afli37/afli37-full.part4.b64,assets/resources/afli37/afli37-full.part5.b64", filename:"afli-37-bahrain-papers-2026.pdf", cta:"قراءة العمل كاملًا"},
    {kind:"study", kindLabel:"بحث علمي", id:"qassab-competencies", img:"assets/resources/qassab-competencies-cover.svg", title:"تنمية المكتبيين معلوماتيًا في ضوء الكفايات المهنية", desc:"بحث من إعداد الدكتور عباس حسن القصاب، منشور ضمن بحوث المؤتمر الدولي التخصصي الثاني في المعلومات والمكتبات — الجزء الثاني، المحور الثاني: المكتبات والأرشيف وتعزيز الوصول إلى المعرفة — الابتكار والتحديات. يتناول التنمية المهنية للمكتبيين في مجال المعلوماتية الرقمية وفق كفايات مهنية محددة.", meta:"PDF · 53 صفحة · 2024", pdf:"assets/resources/qassab-competencies/paper.pdf.b64", filename:"qassab-librarians-information-competencies.pdf", cta:"قراءة البحث كاملًا"},
    {kind:"study", kindLabel:"إصدار خاص", id:"waraqa34", img:"assets/resources/waraqa34-cover.svg", title:"الوراقة — إصدار خاص لمقالات مؤتمر اعلم 34", desc:"إصدار خاص لمقالات علمية بعد مشاركة وفد جمعية المكتبات والمعلومات البحرينية في المؤتمر الـ34 للاتحاد العربي للمكتبات والمعلومات «اعلم» بالرياض، تحت عنوان «المكتبات ومؤسسات المعلومات العربية ودورها في تعزيز الاقتصاد وريادة الأعمال». يضم الإصدار {waraqa}، وكل مقالة متاحة أيضًا بنسخة خاصة بصاحبها.", meta:"PDF · 17 صفحة", pdf:"assets/resources/waraqa34/waraqa34-full.pdf.b64", filename:"waraqa-afli-34.pdf", cta:"قراءة الإصدار كاملًا"},
    {kind:"study", kindLabel:"كتاب", id:"al-murshid", img:"assets/resources/al-murshid-cover.svg?v=60", title:"المرشد في تدريس برنامج مهارات المكتبة والبحث", desc:"دليل استرشادي مبسط للعاملين في المكتبات المدرسية ومراكز مصادر التعلم، من إعداد الدكتور عباس حسن القصاب، صادر عن جمعية المكتبات والمعلومات البحرينية. يتناول التخطيط للدرس واستراتيجيات التدريس والوسائل التعليمية والتقويم وإدارة الصف، مع ملاحق وقائمة بالأهداف السلوكية ونموذج خطة تدريسية.", meta:"PDF · 114 صفحة · 2023", pdf:"assets/resources/al-murshid/al-murshid-book.pdf.b64", filename:"al-murshid-library-research-skills.pdf", cta:"قراءة الكتاب كاملًا"},
    {kind:"study", kindLabel:"مجلة علمية محكمة", id:"waraqa8", img:"assets/resources/waraqa8-cover.svg", title:"مجلة الوراقة — العدد الثامن", desc:"مجلة علمية محكمة تصدرها جمعية المكتبات والمعلومات البحرينية، عدد خاص بالمؤتمر العلمي الافتراضي الثاني «الابتكار في المكتبات المدرسية». يضم العدد {waraqa8}، وكل ورقة متاحة أيضًا بنسخة خاصة بصاحبها.", meta:"PDF · 337 صفحة · فبراير 2023", pdf:"assets/resources/waraqa8/waraqa8-full.part1.b64,assets/resources/waraqa8/waraqa8-full.part2.b64,assets/resources/waraqa8/waraqa8-full.part3.b64,assets/resources/waraqa8/waraqa8-full.part4.b64,assets/resources/waraqa8/waraqa8-full.part5.b64,assets/resources/waraqa8/waraqa8-full.part6.b64,assets/resources/waraqa8/waraqa8-full.part7.b64,assets/resources/waraqa8/waraqa8-full.part8.b64,assets/resources/waraqa8/waraqa8-full.part9.b64,assets/resources/waraqa8/waraqa8-full.part10.b64", filename:"waraqa-issue-8-2023.pdf", cta:"قراءة المجلة كاملة"},
    {kind:"tool", kindLabel:"أداة عملية", title:"حاسبة كتر المؤلف", desc:"احسب رقم كتر للمؤلفين العرب وفق جدول جامعة بيروت الأمريكية، مع خطوات الحساب ونسخ فوري للنتيجة.", meta:"أداة تفاعلية", url:"https://mansi83bh-bit.github.io/cutter-author/", cta:"افتح الحاسبة"},
    {kind:"tool", kindLabel:"أداة عملية", title:"تنزيل شهادات حضور المحاضرات والورش", desc:"اكتب اسمك كما تريده أن يظهر على الشهادة، ونزّلها مباشرة بصيغة صورة أو PDF من هاتفك أو حاسوبك.", meta:"أداة تفاعلية", url:"https://mansi83bh-bit.github.io/certificate-download/?v=30", cta:"نزّل شهادتك"},
  ];

  var resCount = $("#resCount");
  var searchTerm = new URLSearchParams(window.location.search).get("q") || "";

  function resourceCard(r, i, visible){
    var action = r.pdf
      ? '<div class="res-actions"><button class="btn btn-green" type="button" data-pdf="'+r.pdf+'" data-filename="'+r.filename+'" data-mode="read">قراءة داخل الموقع</button>'
        + '<button class="btn btn-outline" type="button" data-pdf="'+r.pdf+'" data-filename="'+r.filename+'" data-mode="download" data-counter="'+(r.id === "afli37" ? "afli37-full" : r.id === "waraqa34" ? "waraqa34-full" : r.id)+'">تنزيل PDF</button></div>'
      + '<p class="dl-count" data-dl-count="'+(r.id === "afli37" ? "afli37-full" : r.id === "waraqa34" ? "waraqa34-full" : r.id)+'" aria-live="polite"></p>'
      : r.url
      ? '<a class="go" href="'+r.url+'" target="_blank" rel="noopener">'+r.cta+' <span aria-hidden="true">\u2190</span></a>'
      : '<button class="go" type="button" data-res="'+i+'">'+r.cta+' <span aria-hidden="true">\u2190</span></button>';
    return '<article class="res'+(visible ? "" : " hide")+'"'+(r.id ? ' id="'+r.id+'"' : '')+'>'
      + (r.img ? '<img class="res-cover" src="'+r.img+'" alt="غلاف '+r.title+'" loading="lazy" />' : '')
      + '<div class="res-body"><div class="top"><span class="kind kind-'+r.kind+'">'+r.kindLabel+'</span><span class="meta">'+r.meta+'</span></div>'
      + '<h3>'+r.title+'</h3><p>'+r.desc.replace("{papers}",
          countLabel(afliPapers.length, "ورقة بحثية واحدة", "ورقتين بحثيتين", "أوراق بحثية", "ورقة بحثية"))
          .replace("{waraqa}", countLabel(waraqaPapers.length, "مقالة واحدة", "مقالتين", "مقالات", "مقالة")).replace("{waraqa8}", countLabel(waraqa8Papers.length, "ورقة بحث واحدة", "ورقتي بحث", "أوراق بحث", "ورقة بحث"))+'</p>' + action + '</div></article>';
  }
  function renderResources(){
    var featured = $("#featuredWork"), paperFeatured = $("#paperWork"), waraqaFeatured = $("#waraqaWork"), bookFeatured = $("#bookWork"), waraqa8Featured = $("#waraqa8Work"), tools = $("#toolsGrid");
    if(!featured && !paperFeatured && !waraqaFeatured && !bookFeatured && !waraqa8Featured && !tools) return;
    var shown = 0, featuredHtml = "", paperHtml = "", waraqaHtml = "", bookHtml = "", waraqa8Html = "", toolsHtml = "";
    resources.forEach(function(r, i){
      var matchText = !searchTerm || (r.title + " " + r.desc + " " + r.kindLabel).indexOf(searchTerm) !== -1;
      if(matchText) shown++;
      var card = resourceCard(r, i, matchText);
      if(r.id === "afli37") featuredHtml += card;
      else if(r.id === "qassab-competencies") paperHtml += card;
      else if(r.id === "waraqa34") waraqaHtml += card;
      else if(r.id === "al-murshid") bookHtml += card;
      else if(r.id === "waraqa8") waraqa8Html += card;
      else if(r.kind === "tool") toolsHtml += card;
    });
    if(featured) featured.innerHTML = featuredHtml;
    if(paperFeatured) paperFeatured.innerHTML = paperHtml;
    if(waraqaFeatured) waraqaFeatured.innerHTML = waraqaHtml;
    if(bookFeatured) bookFeatured.innerHTML = bookHtml;
    if(waraqa8Featured) waraqa8Featured.innerHTML = waraqa8Html;
    if(tools) tools.innerHTML = toolsHtml;
    if(resCount) resCount.textContent =
      countLabel(resources.length + afliPapers.length + waraqaPapers.length + waraqa8Papers.length, "مورد واحد", "موردان", "موارد", "موردًا");
    var toolsCount = $("#toolsCount");
    if(toolsCount) toolsCount.textContent = "(" + countLabel(
      resources.filter(function(r){ return r.kind === "tool"; }).length,
      "أداة واحدة", "أداتان", "أدوات", "أداة") + ")";
    if(featured) bindPdfButtons(featured);
    if(paperFeatured) bindPdfButtons(paperFeatured);
    if(waraqaFeatured) bindPdfButtons(waraqaFeatured);
    if(bookFeatured) bindPdfButtons(bookFeatured);
    if(waraqa8Featured) bindPdfButtons(waraqa8Featured);
    if(tools) bindPdfButtons(tools);
  }


  /* أيقونة فرد (رجل/امرأة) بدل أحرف الاسم في بطاقات المقالات */
  var femaleNames = {"فجر":1,"معصومة":1,"ليلى":1,"زهراء":1,"آسيا":1,"إيمان":1,"حنان":1,"آمال":1,"ربى":1,"نجاح":1,"أسماء":1,"فاطمة":1,"شهد":1,"انتصار":1,"صالحه":1,"صالحة":1};
  function personSvg(female, x){
    if(female) return '<g transform="translate('+x+',0)"><path d="M12 2.6c3.4 0 5.6 2.6 5.6 6.2 0 2.2-.7 4.2-1.8 5.6 1.9.7 3.4 2.2 3.8 4.6l.3 2H4.1l.3-2c.4-2.4 1.9-3.9 3.8-4.6C7.1 13 6.4 11 6.4 8.8c0-3.6 2.2-6.2 5.6-6.2Z"/><ellipse cx="12" cy="8.8" rx="2.7" ry="3.3" fill="#C8102E"/></g>';
    return '<g transform="translate('+x+',0)"><circle cx="12" cy="7.6" r="3.6"/><path d="M4.6 21c.5-3.6 3.6-5.6 7.4-5.6s6.9 2 7.4 5.6Z"/></g>';
  }
  function authorIcon(authors){
    var names = authors.split(/[،,]/).map(function(a){
      return a.replace(/^\s*(أ\.د\.|د\.|أ\.)\s*/,"").trim().split(/\s+/)[0];
    }).filter(Boolean);
    var genders = names.map(function(n){ return !!femaleNames[n]; });
    var inner;
    if(genders.length > 1 && genders[0] !== genders[1]){
      inner = personSvg(genders[0], -4.5) + personSvg(genders[1], 4.5);
    } else {
      inner = personSvg(genders[0], 0);
    }
    return '<span class="paper-num" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + inner + '</svg></span>';
  }

  /* ---------- AFLI 37 papers (each paper read/download) ---------- */
  var afliPapers = [{"n": 1, "title": "استشراف المستقبل والتوجهات الاستراتيجية للمكتبات العامة البحرينية في ظل تطور تطبيقات الذكاء الاصطناعي", "authors": "أ. حسين محمد إبراهيم الفردان، د. أحمد عطية الموالي", "pages": 16, "pdf": "assets/resources/afli37/paper-01.pdf.b64", "filename": "afli-37-paper-01.pdf"}, {"n": 2, "title": "حوكمة البيانات في المكتبات الرقمية: دراسة حالة مشروع المستودع المؤسسي في دارة محمد جابر الأنصاري", "authors": "علي حسن معيوف", "pages": 16, "pdf": "assets/resources/afli37/paper-02.pdf.b64", "filename": "afli-37-paper-02.pdf"}, {"n": 3, "title": "استراتيجيات المكتبات الأكاديمية في حماية الملكية الفكرية في ظل ثورة الذكاء الاصطناعي: مملكة البحرين نموذجًا", "authors": "فجر يوسف البوسميط", "pages": 12, "pdf": "assets/resources/afli37/paper-03.pdf.b64", "filename": "afli-37-paper-03.pdf"}, {"n": 4, "title": "التحديات الأخلاقية للذكاء الاصطناعي التوليدي، وأثره في النتاج الفكري البحريني: دراسة لوجهة نظر إدارة مركز محمد جابر الأنصاري", "authors": "معصومة يوسف أحمد", "pages": 16, "pdf": "assets/resources/afli37/paper-04.pdf.b64", "filename": "afli-37-paper-04.pdf"}, {"n": 5, "title": "نحو تكامل مؤسسات المعلومات الوطنية والحوكمة الرقمية المدعومة بالذكاء الاصطناعي في مملكة البحرين", "authors": "أ. حسين أحمد السماك", "pages": 22, "pdf": "assets/resources/afli37/paper-05.pdf.b64", "filename": "afli-37-paper-05.pdf"}, {"n": 6, "title": "أثر توظيف أدوات الذكاء الاصطناعي على استخدام قواعد البيانات الإلكترونية لدى طلبة الجامعة الخليجية: قاعدة بيانات المنهل أنموذجًا", "authors": "يوسف أحمد حسن الشيخ", "pages": 10, "pdf": "assets/resources/afli37/paper-06.pdf.b64", "filename": "afli-37-paper-06.pdf"}, {"n": 7, "title": "إدارة التغيير وبناء الجدارات المهنية: نموذج مكتبة نادي الخريجين للتحول المؤسسي", "authors": "أ. ليلى عيسى المشيمع", "pages": 16, "pdf": "assets/resources/afli37/paper-07.pdf.b64", "filename": "afli-37-paper-07.pdf"}, {"n": 8, "title": "استراتيجيات الحفظ الرقمي في المكتبات: تبني المعايير الدولية والمنهجيات المبتكرة لضمان استدامة التراث الرقمي: مكتبة بابكو نموذجًا", "authors": "حمزة عيد بسيرة", "pages": 14, "pdf": "assets/resources/afli37/paper-08.pdf.b64", "filename": "afli-37-paper-08.pdf"}, {"n": 9, "title": "استشراف مستقبل حماية البيانات والخصوصية وحوكمتها في المكتبات بمملكة البحرين حتى عام 2031م", "authors": "حسين علي حسن", "pages": 12, "pdf": "assets/resources/afli37/paper-09.pdf.b64", "filename": "afli-37-paper-09.pdf"}, {"n": 10, "title": "تحليل فاعلية البرامج التدريبية في تأهيل اختصاصيي المعلومات والأرشيفيين: دراسة تطبيقية في جمعية المكتبات والمعلومات البحرينية", "authors": "محمد جاسم الموالني", "pages": 16, "pdf": "assets/resources/afli37/paper-10.pdf.b64", "filename": "afli-37-paper-10.pdf"}, {"n": 11, "title": "توظيف تقنيات الذكاء الاصطناعي في مكتبة الجامعة الأمريكية بالبحرين: نحو تعزيز التعلم والبحث مع مراعاة البعد الأخلاقي", "authors": "باسم سعيد عبدالله", "pages": 14, "pdf": "assets/resources/afli37/paper-11.pdf.b64", "filename": "afli-37-paper-11.pdf"}];
  var waraqaPapers = [{"n": 1, "title": "الثقافة والاستثمار بين الهواجس والأمنيات: المكتبات أنموذجًا", "authors": "د. عباس حسن القصاب", "pages": "2–3", "pdf": "assets/resources/waraqa34/article-01.pdf.b64", "filename": "waraqa-34-article-01.pdf"}, {"n": 2, "title": "دور التحول الرقمي في زمن الاقتصاد البنفسجي وأثره في الحفاظ على التراث والإنتاج الفكري في المكتبات الوطنية", "authors": "أ. حسين أحمد السماك", "pages": "3–6", "pdf": "assets/resources/waraqa34/article-02.pdf.b64", "filename": "waraqa-34-article-02.pdf"}, {"n": 3, "title": "أثر السياسات التسويقية في تعزيز الخطط الاستثمارية في المكتبات الأكاديمية", "authors": "أ. زهراء الفردان", "pages": "6–8", "pdf": "assets/resources/waraqa34/article-03.pdf.b64", "filename": "waraqa-34-article-03.pdf"}, {"n": 4, "title": "الاقتصاد الإبداعي (المكتبات نموذجًا)", "authors": "أ. حمزة عيد أحمد بسيرة", "pages": "8–9", "pdf": "assets/resources/waraqa34/article-04.pdf.b64", "filename": "waraqa-34-article-04.pdf"}, {"n": 5, "title": "أثر توظيف الذكاء الاصطناعي في المكتبات", "authors": "أ. آسيا موسى جعفر الحياكي", "pages": "10–11", "pdf": "assets/resources/waraqa34/article-05.pdf.b64", "filename": "waraqa-34-article-05.pdf"}, {"n": 6, "title": "دور مراكز مصادر التعلم في دعم نمو الاقتصاد البنفسجي في مدارس البحرين", "authors": "أ. علي حسن معيوف", "pages": "11–13", "pdf": "assets/resources/waraqa34/article-06.pdf.b64", "filename": "waraqa-34-article-06.pdf"}, {"n": 7, "title": "دور المكتبة الخضراء وأثرها في التنمية المستدامة", "authors": "أ. إيمان آل طوق، أ. حنان العكراوي", "pages": "13–15", "pdf": "assets/resources/waraqa34/article-07.pdf.b64", "filename": "waraqa-34-article-07.pdf"}, {"n": 8, "title": "دور مؤسسات المعلومات في مملكة البحرين نحو تعزيز الاقتصاد البنفسجي في ظل رؤية 2030", "authors": "أ. ليلى عيسى أحمد", "pages": "15–17", "pdf": "assets/resources/waraqa34/article-08.pdf.b64", "filename": "waraqa-34-article-08.pdf"}];
  var papersList = $("#papersList"), papersSearch = $("#papersSearch"), papersEmpty = $("#papersEmpty");
  function renderPapers(){
    if(!papersList) return;
    var q = papersSearch ? papersSearch.value.trim() : "";
    var shown = 0;
    papersList.innerHTML = afliPapers.map(function(p){
      var match = !q || (p.title + " " + p.authors).indexOf(q) !== -1;
      if(match) shown++;
      return '<article class="paper'+(match ? "" : " hide")+'" id="paper-'+String(p.n).padStart(2,"0")+'">'
        + authorIcon(p.authors)
        + '<div class="paper-main"><p class="paper-authors">'+p.authors+'</p><h3>'+p.title+'</h3>'
        + '<p class="paper-meta">ورقة بحثية · '+p.pages+' صفحة · مؤتمر اعلم 37 · 2026</p>'
        + '<p class="dl-count" data-dl-count="afli37-paper-'+String(p.n).padStart(2,"0")+'" aria-live="polite"></p></div>'
        + '<div class="paper-actions">'
        + '<button class="btn btn-green" type="button" data-pdf="'+p.pdf+'" data-filename="'+p.filename+'" data-mode="read">قراءة</button>'
        + '<button class="btn btn-outline" type="button" data-pdf="'+p.pdf+'" data-filename="'+p.filename+'" data-mode="download" data-counter="afli37-paper-'+String(p.n).padStart(2,"0")+'">تنزيل</button>'
        + '</div></article>';
    }).join("");
    if(papersEmpty) papersEmpty.classList.toggle("show", shown === 0);
    var papersCountText = $("#papersCountText");
    if(papersCountText) papersCountText.textContent =
      countLabel(afliPapers.length, "ورقة بحثية واحدة", "ورقتان بحثيتان", "أوراق بحثية", "ورقة بحثية")
      + " لأعضاء الجمعية، لكل ورقة قراءة وتنزيل خاص بها.";
    bindPdfButtons(papersList);
    if(typeof loadDownloadCounts === "function") loadDownloadCounts();
  }
  if(papersSearch) papersSearch.addEventListener("input", renderPapers);
  var waraqaList = $("#waraqaList"), waraqaSearch = $("#waraqaSearch"), waraqaEmpty = $("#waraqaEmpty");
  function renderWaraqa(){
    if(!waraqaList) return;
    var q = waraqaSearch ? waraqaSearch.value.trim() : "";
    var shown = 0;
    waraqaList.innerHTML = waraqaPapers.map(function(p){
      var match = !q || (p.title + " " + p.authors).indexOf(q) !== -1;
      if(match) shown++;
      return '<article class="paper'+(match ? "" : " hide")+'" id="waraqa-article-'+String(p.n).padStart(2,"0")+'">'
        + authorIcon(p.authors)
        + '<div class="paper-main"><p class="paper-authors">'+p.authors+'</p><h3>'+p.title+'</h3>'
        + '<p class="paper-meta">مقالة علمية · الوراقة · مؤتمر اعلم 34 · صفحات الإصدار '+p.pages+'</p>'
        + '<p class="dl-count" data-dl-count="waraqa34-article-'+String(p.n).padStart(2,"0")+'" aria-live="polite"></p></div>'
        + '<div class="paper-actions">'
        + '<button class="btn btn-green" type="button" data-pdf="'+p.pdf+'" data-filename="'+p.filename+'" data-mode="read">قراءة</button>'
        + '<button class="btn btn-outline" type="button" data-pdf="'+p.pdf+'" data-filename="'+p.filename+'" data-mode="download" data-counter="waraqa34-article-'+String(p.n).padStart(2,"0")+'">تنزيل</button>'
        + '</div></article>';
    }).join("");
    if(waraqaEmpty) waraqaEmpty.classList.toggle("show", shown === 0);
    var wc = $("#waraqaCountText");
    if(wc) wc.textContent = countLabel(waraqaPapers.length, "مقالة واحدة", "مقالتان", "مقالات", "مقالة")
      + "، لكل صاحب مقالة نسخته الخاصة للقراءة والتنزيل.";
    bindPdfButtons(waraqaList);
    if(typeof loadDownloadCounts === "function") loadDownloadCounts();
  }
  if(waraqaSearch) waraqaSearch.addEventListener("input", renderWaraqa);


  var waraqa8Papers = [{"n": 1, "title": "دور المعلمات في تفعيل التعلم الذاتي عند الطفل عبر استثمار ركن المكتبة: مرحلة الطفولة المبكرة أنموذج", "authors": "محمد بن ناصر إبراهيم الهلال، صالحه بنت عبده علي عسيري", "pages": "17–25", "pdf": "assets/resources/waraqa8/paper-01.pdf.b64", "filename": "waraqa-8-paper-01.pdf"}, {"n": 2, "title": "المشروع الابتكاري لمكتبة الدروس الافتراضية بمركز مصادر التعلم بمدرسة الميثاق الوطني الإعدادية للبنين", "authors": "علي سلمان عبد الوهاب", "pages": "27–43", "pdf": "assets/resources/waraqa8/paper-02.pdf.b64", "filename": "waraqa-8-paper-02.pdf"}, {"n": 3, "title": "المكتبات المدرسية الجزائرية في ظل التنظيم الإداري السائد – مساهمات وتحديات", "authors": "أ.د. يوب آمال", "pages": "44–57", "pdf": "assets/resources/waraqa8/paper-03.pdf.b64", "filename": "waraqa-8-paper-03.pdf"}, {"n": 4, "title": "دور وسائل التواصل الاجتماعي في تقديم خدمات مراكز مصادر التعلم في ظل جائحة كورونا (Covid-19) بالمرحلة الثانوية بمدارس التعليم الأهلي بمكة", "authors": "أ. ربى نواف بوقس", "pages": "59–101", "pdf": "assets/resources/waraqa8/paper-04.pdf.b64", "filename": "waraqa-8-paper-04.pdf"}, {"n": 5, "title": "تأثير تصميم المساحات في المكتبات المدرسية على تنمية الإبداع لدى الطلبة في المدارس الخاصة في البحرين", "authors": "أ. معصومة يوسف أحمد", "pages": "103–156", "pdf": "assets/resources/waraqa8/paper-05.part1.b64,assets/resources/waraqa8/paper-05.part2.b64", "filename": "waraqa-8-paper-05.pdf"}, {"n": 6, "title": "واقع الابتكار في حصص المكتبة بمدارس البحرين الحكومية للمرحلة الإعدادية للبنين أثناء أزمة كورونا", "authors": "عبدالله زهير", "pages": "157–168", "pdf": "assets/resources/waraqa8/paper-06.pdf.b64", "filename": "waraqa-8-paper-06.pdf"}, {"n": 7, "title": "حتمية تطوير المكتبات المدرسية في عصر الإنترنت والمعرفة: رؤية تربوية معاصرة", "authors": "د. حنان الصادق بيزان", "pages": "169–181", "pdf": "assets/resources/waraqa8/paper-07.pdf.b64", "filename": "waraqa-8-paper-07.pdf"}, {"n": 8, "title": "خطوة بخطوة نحو تحقيق الإبداع في المكتبات المدرسية: دراسة حالة على مكتبة مدرسة بني عدي الرسمية للغات بمحافظة أسيوط – مصر", "authors": "د. نجاح عبد الكريم أحمد عمر خاطر", "pages": "183–204", "pdf": "assets/resources/waraqa8/paper-08.pdf.b64", "filename": "waraqa-8-paper-08.pdf"}, {"n": 9, "title": "ابتكار طرق تنشيط المكتبات المدرسية خلال فترة الجائحة", "authors": "أسماء شرايبي", "pages": "205–233", "pdf": "assets/resources/waraqa8/paper-09.part1.b64,assets/resources/waraqa8/paper-09.part2.b64", "filename": "waraqa-8-paper-09.pdf"}, {"n": 10, "title": "قياس رأس المال المعرفي ودوره في دعم الابتكار بالمكتبات المدرسية في دولة الكويت: دراسة تطبيقية", "authors": "أ. فاطمة مسفر العجمي", "pages": "235–265", "pdf": "assets/resources/waraqa8/paper-10.pdf.b64", "filename": "waraqa-8-paper-10.pdf"}, {"n": 11, "title": "التلعيب في المكتبات المدرسية: تجارب وتطبيقات", "authors": "شهد عبدالله المطرفي", "pages": "267–289", "pdf": "assets/resources/waraqa8/paper-11.pdf.b64", "filename": "waraqa-8-paper-11.pdf"}, {"n": 12, "title": "توظيف خدمات بوابة عين الإلكترونية في تطوير المكتبات المدرسية السعودية (دراسة تحليلية تقييمية)", "authors": "هاني عبداللطيف الحاجي", "pages": "291–318", "pdf": "assets/resources/waraqa8/paper-12.pdf.b64", "filename": "waraqa-8-paper-12.pdf"}, {"n": 13, "title": "الإدارة والابتكار في المكتبات المدرسية: مكتبات مدارس الموهوبين نموذجًا", "authors": "انتصار حسين أبوبكر الصديق", "pages": "319–332", "pdf": "assets/resources/waraqa8/paper-13.pdf.b64", "filename": "waraqa-8-paper-13.pdf"}];
  var waraqa8List = $("#waraqa8List"), waraqa8Search = $("#waraqa8Search"), waraqa8Empty = $("#waraqa8Empty");
  function renderWaraqa8(){
    if(!waraqa8List) return;
    var q = waraqa8Search ? waraqa8Search.value.trim() : "";
    var shown = 0;
    waraqa8List.innerHTML = waraqa8Papers.map(function(p){
      var match = !q || (p.title + " " + p.authors).indexOf(q) !== -1;
      if(match) shown++;
      return '<article class="paper'+(match ? "" : " hide")+'" id="waraqa8-paper-'+String(p.n).padStart(2,"0")+'">'
        + authorIcon(p.authors)
        + '<div class="paper-main"><p class="paper-authors">'+p.authors+'</p><h3>'+p.title+'</h3>'
        + '<p class="paper-meta">ورقة بحث · مجلة الوراقة · العدد الثامن · صفحات المجلة '+p.pages+'</p>'
        + '<p class="dl-count" data-dl-count="waraqa8-paper-'+String(p.n).padStart(2,"0")+'" aria-live="polite"></p></div>'
        + '<div class="paper-actions">'
        + '<button class="btn btn-green" type="button" data-pdf="'+p.pdf+'" data-filename="'+p.filename+'" data-mode="read">قراءة</button>'
        + '<button class="btn btn-outline" type="button" data-pdf="'+p.pdf+'" data-filename="'+p.filename+'" data-mode="download" data-counter="waraqa8-paper-'+String(p.n).padStart(2,"0")+'">تنزيل</button>'
        + '</div></article>';
    }).join("");
    if(waraqa8Empty) waraqa8Empty.classList.toggle("show", shown === 0);
    var wc = $("#waraqa8CountText");
    if(wc) wc.textContent = countLabel(waraqa8Papers.length, "ورقة بحث واحدة", "ورقتا بحث", "أوراق بحث", "ورقة بحث")
      + "، لكل صاحب ورقة نسخته الخاصة للقراءة والتنزيل.";
    bindPdfButtons(waraqa8List);
    if(typeof loadDownloadCounts === "function") loadDownloadCounts();
  }
  if(waraqa8Search) waraqa8Search.addEventListener("input", renderWaraqa8);


  /* ---------- PDF read/download (files stored base64 in repo) ---------- */
  var pdfCache = {};
  function pdfBlobUrl(path){
    if(pdfCache[path]) return pdfCache[path];
    pdfCache[path] = Promise.all(path.split(",").map(function(part){
      return fetch(part).then(function(r){
        if(!r.ok) throw new Error("fetch failed");
        return r.text();
      });
    })).then(function(parts){ return parts.join(""); }).then(function(b64){
      var bin = atob(b64.replace(/\s/g,""));
      var bytes = new Uint8Array(bin.length);
      for(var i=0;i<bin.length;i++) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], {type:"application/pdf"}));
    });
    return pdfCache[path];
  }
  function bindPdfButtons(scope){
    $$("[data-pdf]", scope || document).forEach(function(b){
      if(b.dataset.pdfBound) return;
      b.dataset.pdfBound = "1";
      b.addEventListener("click", function(){
        var mode = b.getAttribute("data-mode"), filename = b.getAttribute("data-filename");
        var win = mode === "read" ? window.open("", "_blank") : null;
        var label = b.textContent;
        b.disabled = true; b.textContent = "جارٍ التجهيز…";
        pdfBlobUrl(b.getAttribute("data-pdf")).then(function(url){
          b.disabled = false; b.textContent = label;
          if(mode === "read"){
            if(win) win.location = url; else window.location = url;
          } else {
            var a = document.createElement("a");
            a.href = url; a.download = filename;
            document.body.appendChild(a); a.click(); a.remove();
            hitDownloadCounter(b.getAttribute("data-counter"));
          }
        }).catch(function(){
          b.disabled = false; b.textContent = label;
          if(win) win.close();
          showToast("تعذر تجهيز الملف، حاول مرة أخرى.");
        });
      });
    });
  }

  /* ---------- download counters (PDF) + video views ----------
     PDF downloads are counted by the free Abacus counter service
     (no account): GET /get/<ns>/<key> reads, /hit/<ns>/<key> adds one.
     Only an actual download click hits the counter; reading inside
     the site does not. Counts start from installation (23 Dec 2026).
     Video views are the real YouTube counts in assets/video-views.json,
     refreshed by the scheduled job association-video-views. */
  var COUNTER_NS = "blia-bahrain-library";
  var COUNTER_API = "https://abacus.jasoncameron.dev";
  function dlCountText(n){
    return "عدد مرات التنزيل: " + n.toLocaleString("en-US");
  }
  function showDownloadCount(key, n){
    $$('[data-dl-count="'+key+'"]').forEach(function(el){
      el.textContent = dlCountText(n);
    });
  }
  function loadDownloadCounts(){
    var keys = {};
    $$("[data-dl-count]").forEach(function(el){ keys[el.getAttribute("data-dl-count")] = 1; });
    Object.keys(keys).forEach(function(key){
      fetch(COUNTER_API + "/get/" + COUNTER_NS + "/" + key)
        .then(function(r){ return r.ok ? r.json() : {value: 0}; })
        .then(function(d){ showDownloadCount(key, d.value || 0); })
        .catch(function(){ /* leave blank if the counter is unreachable */ });
    });
  }
  function hitDownloadCounter(key){
    if(!key) return;
    fetch(COUNTER_API + "/hit/" + COUNTER_NS + "/" + key)
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){ if(d && typeof d.value === "number") showDownloadCount(key, d.value); })
      .catch(function(){});
  }
  function viewsText(n){
    if(n === 1) return "مشاهدة واحدة على يوتيوب";
    if(n === 2) return "مشاهدتان على يوتيوب";
    return n.toLocaleString("en-US") + " " + (n >= 3 && n <= 10 ? "مشاهدات" : "مشاهدة") + " على يوتيوب";
  }
  function loadVideoViews(){
    var cards = $$(".rec[data-video]");
    if(!cards.length) return;
    fetch("assets/video-views.json", {cache: "no-cache"})
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){
        if(!d || !d.views) return;
        cards.forEach(function(card){
          var n = d.views[card.getAttribute("data-video")];
          if(typeof n !== "number") return;
          var body = $(".rbody", card), watch = $(".watch", card);
          if(!body || $(".views", card)) return;
          var el = document.createElement("span");
          el.className = "views";
          el.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg> ' + viewsText(n);
          if(watch) body.insertBefore(el, watch); else body.appendChild(el);
        });
      })
      .catch(function(){});
  }

  renderPapers();
  renderWaraqa(); renderWaraqa8();
  renderResources();
  loadDownloadCounts();
  loadVideoViews();
  bindPdfButtons(document);

  /* highlight anchored card (from site search) */
  if(window.location.hash){
    var target = document.getElementById(window.location.hash.slice(1));
    if(target){
      target.classList.add("anchor-highlight");
      setTimeout(function(){ target.scrollIntoView({behavior:"smooth", block:"center"}); }, 350);
    }
  }

  /* ---------- global site search (header + homepage) ---------- */
  var SEARCH_INDEX = [{"s": "الموارد", "t": "الحضور العلمي البحريني في مؤتمر اعلم 37", "m": "أعمال مؤتمر · PDF · 184 صفحة · 2026", "x": "الحضور العلمي البحريني في مؤتمر اعلم 37 مجموعة الأوراق العلمية لأعضاء الجمعية البحرينية للمكتبات والمعلومات والأرشيف، المقدمة في المؤتمر السنوي السابع والثلاثين للاتحاد العربي للمكتبات والمعلومات «اعلم» بالرباط (30 نوفمبر – 2 ديسمبر 2026)، تحت عنوان «حوكمة المستقبل الرقمي لمؤسسات المعلومات والأرشيفات: التقنيات الذكية والتحولات الاستراتيجية». يضم العمل أوراقه البحثية، وكل ورقة متاحة أيضًا. أوراق علمية أعضاء الجمعية البحرينية للمكتبات والمعلومات والأرشيف مؤتمر اعلم الرباط قراءة تنزيل", "u": "resources.html#afli37"}, {"s": "الموارد", "t": "استشراف المستقبل والتوجهات الاستراتيجية للمكتبات العامة البحرينية في ظل تطور تطبيقات الذكاء الاصطناعي", "m": "ورقة بحثية · أ. حسين محمد إبراهيم الفردان، د. أحمد عطية الموالي · مؤتمر اعلم 37", "x": "استشراف المستقبل والتوجهات الاستراتيجية للمكتبات العامة البحرينية في ظل تطور تطبيقات الذكاء الاصطناعي أ. حسين محمد إبراهيم الفردان، د. أحمد عطية الموالي ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-01"}, {"s": "الموارد", "t": "حوكمة البيانات في المكتبات الرقمية: دراسة حالة مشروع المستودع المؤسسي في دارة محمد جابر الأنصاري", "m": "ورقة بحثية · علي حسن معيوف · مؤتمر اعلم 37", "x": "حوكمة البيانات في المكتبات الرقمية: دراسة حالة مشروع المستودع المؤسسي في دارة محمد جابر الأنصاري علي حسن معيوف ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-02"}, {"s": "الموارد", "t": "استراتيجيات المكتبات الأكاديمية في حماية الملكية الفكرية في ظل ثورة الذكاء الاصطناعي: مملكة البحرين نموذجًا", "m": "ورقة بحثية · فجر يوسف البوسميط · مؤتمر اعلم 37", "x": "استراتيجيات المكتبات الأكاديمية في حماية الملكية الفكرية في ظل ثورة الذكاء الاصطناعي: مملكة البحرين نموذجًا فجر يوسف البوسميط ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-03"}, {"s": "الموارد", "t": "التحديات الأخلاقية للذكاء الاصطناعي التوليدي، وأثره في النتاج الفكري البحريني: دراسة لوجهة نظر إدارة مركز محمد جابر الأنصاري", "m": "ورقة بحثية · معصومة يوسف أحمد · مؤتمر اعلم 37", "x": "التحديات الأخلاقية للذكاء الاصطناعي التوليدي، وأثره في النتاج الفكري البحريني: دراسة لوجهة نظر إدارة مركز محمد جابر الأنصاري معصومة يوسف أحمد ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-04"}, {"s": "الموارد", "t": "نحو تكامل مؤسسات المعلومات الوطنية والحوكمة الرقمية المدعومة بالذكاء الاصطناعي في مملكة البحرين", "m": "ورقة بحثية · أ. حسين أحمد السماك · مؤتمر اعلم 37", "x": "نحو تكامل مؤسسات المعلومات الوطنية والحوكمة الرقمية المدعومة بالذكاء الاصطناعي في مملكة البحرين أ. حسين أحمد السماك ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-05"}, {"s": "الموارد", "t": "أثر توظيف أدوات الذكاء الاصطناعي على استخدام قواعد البيانات الإلكترونية لدى طلبة الجامعة الخليجية: قاعدة بيانات المنهل أنموذجًا", "m": "ورقة بحثية · يوسف أحمد حسن الشيخ · مؤتمر اعلم 37", "x": "أثر توظيف أدوات الذكاء الاصطناعي على استخدام قواعد البيانات الإلكترونية لدى طلبة الجامعة الخليجية: قاعدة بيانات المنهل أنموذجًا يوسف أحمد حسن الشيخ ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-06"}, {"s": "الموارد", "t": "إدارة التغيير وبناء الجدارات المهنية: نموذج مكتبة نادي الخريجين للتحول المؤسسي", "m": "ورقة بحثية · أ. ليلى عيسى المشيمع · مؤتمر اعلم 37", "x": "إدارة التغيير وبناء الجدارات المهنية: نموذج مكتبة نادي الخريجين للتحول المؤسسي أ. ليلى عيسى المشيمع ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-07"}, {"s": "الموارد", "t": "استراتيجيات الحفظ الرقمي في المكتبات: تبني المعايير الدولية والمنهجيات المبتكرة لضمان استدامة التراث الرقمي: مكتبة بابكو نموذجًا", "m": "ورقة بحثية · حمزة عيد بسيرة · مؤتمر اعلم 37", "x": "استراتيجيات الحفظ الرقمي في المكتبات: تبني المعايير الدولية والمنهجيات المبتكرة لضمان استدامة التراث الرقمي: مكتبة بابكو نموذجًا حمزة عيد بسيرة ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-08"}, {"s": "الموارد", "t": "استشراف مستقبل حماية البيانات والخصوصية وحوكمتها في المكتبات بمملكة البحرين حتى عام 2031م", "m": "ورقة بحثية · حسين علي حسن · مؤتمر اعلم 37", "x": "استشراف مستقبل حماية البيانات والخصوصية وحوكمتها في المكتبات بمملكة البحرين حتى عام 2031م حسين علي حسن ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-09"}, {"s": "الموارد", "t": "تحليل فاعلية البرامج التدريبية في تأهيل اختصاصيي المعلومات والأرشيفيين: دراسة تطبيقية في جمعية المكتبات والمعلومات البحرينية", "m": "ورقة بحثية · محمد جاسم الموالني · مؤتمر اعلم 37", "x": "تحليل فاعلية البرامج التدريبية في تأهيل اختصاصيي المعلومات والأرشيفيين: دراسة تطبيقية في جمعية المكتبات والمعلومات البحرينية محمد جاسم الموالني ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-10"}, {"s": "الموارد", "t": "توظيف تقنيات الذكاء الاصطناعي في مكتبة الجامعة الأمريكية بالبحرين: نحو تعزيز التعلم والبحث مع مراعاة البعد الأخلاقي", "m": "ورقة بحثية · باسم سعيد عبدالله · مؤتمر اعلم 37", "x": "توظيف تقنيات الذكاء الاصطناعي في مكتبة الجامعة الأمريكية بالبحرين: نحو تعزيز التعلم والبحث مع مراعاة البعد الأخلاقي باسم سعيد عبدالله ورقة بحثية مؤتمر اعلم 37 الحضور العلمي البحريني قراءة تنزيل", "u": "resources.html#paper-11"}, {"s": "الفعاليات والورش", "t": "ويبينار: إعادة تشكيل دور أخصائي المكتبات في البيئة الرقمية الذكية", "m": "الثلاثاء 29 ديسمبر 2026 — 07:00 مساءً — عبر Zoom · فعالية قادمة", "x": "ويبينار إعادة تشكيل دور أخصائي المكتبات في البيئة الرقمية الذكية تقديم د. علي خالد طوالبة أستاذ مساعد في علم المكتبات والمعلومات والأرشفة بجامعة البلقاء التطبيقية في الأردن إدارة أ. حسين السماك رئيس مجلس إدارة الجمعية البحرينية للمكتبات والمعلومات والأرشيف الثلاثاء 29 ديسمبر 2026 07:00 مساءً عبر Zoom بالتعاون مع مركز سبائك للتعليم والتدريب فعالية قادمة", "u": "events.html#webinar-smart-librarian-2026-12"}, {"s": "الفعاليات والورش", "t": "المؤتمر السنوي 37 للاتحاد العربي للمكتبات والمعلومات «اعلم» — الرباط", "m": "30 نوفمبر – 2 ديسمبر 2026 · مؤتمر", "x": "30 نوفمبر – 2 ديسمبر 2026 مؤتمر المؤتمر السنوي 37 للاتحاد العربي للمكتبات والمعلومات «اعلم» — الرباط مشاركة 12 باحثًا من أعضاء الجمعية بـ11 ورقة علمية بقيادة رئيس مجلس الإدارة أ. حسين أحمد السماك عرض التفاصيل وصور التغطية «حوكمة المستقبل الرقمي لمؤسسات المعلومات والأرشيفات: التقنيات الذكية والتحولات الاستراتيجية»، بالتعاون مع أرشيف المغرب. من الأوراق الموثقة: ليلى عيسى أحمد (إدارة التغيير وبناء الجدارات المهنية)، حسين أحمد السماك (تكامل مؤسسات المعلومات الوطنية والحوكمة الرقمية بالذكاء الاصطناعي)، أحمد عطية الموالي وحسين محمد الفردان (استشراف مستقبل المكتبات العامة)، حسين علي (حماية البيانات والخصوصية وحوكمتها حتى 2031)، يوسف أحمد الشيخ (أدوات الذكاء الاصطناعي وقواعد البيانات – المنهل أنموذجًا). صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#afli-conference-rabat-2026"}, {"s": "الفعاليات والورش", "t": "ورشة «كيف تقرأ كتابًا وتلخصه» ضمن معرض الكتاب بجامعة بوليتكنك البحرين", "m": "25 نوفمبر 2026 — جامعة بوليتكنك البحرين · ورشة", "x": "25 نوفمبر 2026 — جامعة بوليتكنك البحرين ورشة ورشة «كيف تقرأ كتابًا وتلخصه» ضمن معرض الكتاب بجامعة بوليتكنك البحرين أ. رائد منصور البصري، رئيس لجنة الإعلام والعلاقات العامة عرض التفاصيل وصور التغطية ستة محاور من أنماط القرّاء إلى فن التلخيص، ضمن فعاليات معرض الكتاب بالجامعة (قاعة البحرين، مبنى 12). صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#workshop-read-summarize-2026-11"}, {"s": "الفعاليات والورش", "t": "التسويق الإلكتروني في المكتبات ومراكز المعلومات", "m": "22 نوفمبر 2026 — عبر Zoom · ويبينار", "x": "22 نوفمبر 2026 — عبر Zoom ويبينار التسويق الإلكتروني في المكتبات ومراكز المعلومات د. أمل محمد المغربي (جامعة المنصورة، مصر) — 167 مشاركًا عرض التفاصيل وصور التغطية ضمن الموسم الثقافي «أملك للمعرفة» بالتعاون مع مركز سبائك للتعليم والتدريب، مجانًا مع شهادة مشاركة. التسجيل متاح في مكتبة التسجيلات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#webinar-e-marketing-2026-11"}, {"s": "الفعاليات والورش", "t": "تطور الذكاء الاصطناعي في التعليم الأكاديمي والبحث العلمي — مع إضاءة على الدور المرتقب للمكتبة الجامعية", "m": "28 أكتوبر 2026 — عبر Zoom · ويبينار", "x": "28 أكتوبر 2026 — عبر Zoom ويبينار تطور الذكاء الاصطناعي في التعليم الأكاديمي والبحث العلمي — مع إضاءة على الدور المرتقب للمكتبة الجامعية د. عماد عبد المنعم بشير (الجامعة الأمريكية في بغداد) — 173 مشاركًا عرض التفاصيل وصور التغطية ضمن الموسم الثقافي «أملك للمعرفة» بالتعاون مع مركز سبائك للتعليم والتدريب. التسجيل متاح في مكتبة التسجيلات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#webinar-ai-university-2026-10"}, {"s": "الفعاليات والورش", "t": "محاضرة «المكتبات كمحركات ثقافية: إحياء الشغف بالكتاب والقراءة»", "m": "25 أكتوبر 2026 — أسرة الأدباء والكتاب، الزنج · محاضرة", "x": "25 أكتوبر 2026 — أسرة الأدباء والكتاب، الزنج محاضرة محاضرة «المكتبات كمحركات ثقافية: إحياء الشغف بالكتاب والقراءة» أ. حسين علي حسن، أمين سر الجمعية — إدارة أ. كريم رضي عرض التفاصيل وصور التغطية بمناسبة اليوم العالمي للمكتبات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#lecture-libraries-cultural-engines-2026-10"}, {"s": "الفعاليات والورش", "t": "ورشة «فن إعداد وعرض الشرائح المرئية في المؤتمرات والملتقيات العلمية»", "m": "24 أكتوبر 2026 — أكاديمية الأسياد، توبلي · ورشة", "x": "24 أكتوبر 2026 — أكاديمية الأسياد، توبلي ورشة ورشة «فن إعداد وعرض الشرائح المرئية في المؤتمرات والملتقيات العلمية» أ. معصومة يوسف عرض التفاصيل وصور التغطية ورشة حضورية في مهارات العرض العلمي المرئي. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#workshop-slides-2026-10"}, {"s": "الفعاليات والورش", "t": "حضور أم استعراض مهني؟ أخصائي المعلومات في العصر الرقمي", "m": "30 سبتمبر 2026 — عبر Zoom · ويبينار", "x": "30 سبتمبر 2026 — عبر Zoom ويبينار حضور أم استعراض مهني؟ أخصائي المعلومات في العصر الرقمي أ. وضحة عبد الرحيم أحمد (جامعة الخليج للعلوم والتكنولوجيا، الكويت) — 106 مشاركين عرض التفاصيل وصور التغطية ضمن الموسم الثقافي «أملك للمعرفة» بالتعاون مع مركز سبائك للتعليم والتدريب. التسجيل متاح في مكتبة التسجيلات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#webinar-professional-presence-2026-09"}, {"s": "الفعاليات والورش", "t": "«البحرين تقرأ 2026» — النسخة الثانية", "m": "21–24 سبتمبر 2026 — قاعة عيسى بن سلمان الثقافية، نادي الخريجين – العدلية · مبادرة", "x": "21–24 سبتمبر 2026 — قاعة عيسى بن سلمان الثقافية، نادي الخريجين – العدلية مبادرة «البحرين تقرأ 2026» — النسخة الثانية تنظيم نادي الخريجين بالتعاون مع الجمعية — افتتحها سعادة نبيل بن يعقوب الحمر، مستشار جلالة الملك لشؤون الإعلام عرض التفاصيل وصور التغطية معرض كتاب وورش ومحاضرات ومناقشات وتدشين إصدارات وجلسات قراءة على فترتين يوميًا، وجناح كتب جامعية مجانية للجمعية الأهلية لدعم التعليم والتدريب. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#bahrain-reads-2026"}, {"s": "الفعاليات والورش", "t": "المؤتمر السنوي 26 للجمعية المصرية للمكتبات والمعلومات والأرشيف", "m": "19–20 أغسطس 2026 — مكتبة الإسكندرية · مؤتمر", "x": "19–20 أغسطس 2026 — مكتبة الإسكندرية مؤتمر المؤتمر السنوي 26 للجمعية المصرية للمكتبات والمعلومات والأرشيف الجمعية ضيف شرف ممثلة برئيسها أ. حسين أحمد السماك عرض التفاصيل وصور التغطية تحت شعار «المكتبات والمتاحف والأرشيفات في خدمة ذاكرة الوطن والعالم». صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#egypt-conference-2026-08"}, {"s": "الفعاليات والورش", "t": "الذكاء الاصطناعي كأداة للتحليل المعلوماتي", "m": "12 أغسطس 2026 — عبر Zoom · ويبينار", "x": "12 أغسطس 2026 — عبر Zoom ويبينار الذكاء الاصطناعي كأداة للتحليل المعلوماتي د. عبد الله محروس مشورة (جامعة صنعاء) — 202 مشارك عرض التفاصيل وصور التغطية ضمن الموسم الثقافي «أملك للمعرفة» بالتعاون مع مركز سبائك للتعليم والتدريب. التسجيل متاح في مكتبة التسجيلات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#webinar-ai-analysis-2026-08"}, {"s": "الفعاليات والورش", "t": "حوكمة البيانات في مؤسسات المعلومات: دور المكتبات في تعزيز الثقة والابتكار", "m": "28 يوليو 2026 — عبر Zoom · ويبينار", "x": "28 يوليو 2026 — عبر Zoom ويبينار حوكمة البيانات في مؤسسات المعلومات: دور المكتبات في تعزيز الثقة والابتكار د. إنتصار الكيال — أكثر من 150 مشاركًا عرض التفاصيل وصور التغطية ضمن الموسم الثقافي «أملك للمعرفة» بالتعاون مع مركز سبائك للتعليم والتدريب. التسجيل متاح في مكتبة التسجيلات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#webinar-data-governance-2026-07"}, {"s": "الفعاليات والورش", "t": "أرشفة الصور الفوتوغرافية: الحقوق والذاكرة والمستقبل", "m": "10 يونيو 2026 — عبر Zoom · ويبينار", "x": "10 يونيو 2026 — عبر Zoom ويبينار أرشفة الصور الفوتوغرافية: الحقوق والذاكرة والمستقبل أ. أحمد عبيد — 134 مشاركًا عرض التفاصيل وصور التغطية احتفاءً بالأسبوع العالمي للأرشيف، ضمن الموسم الثقافي «أملك للمعرفة» بالتعاون مع مركز سبائك للتعليم والتدريب. التسجيل متاح في مكتبة التسجيلات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#webinar-photo-archiving-2026-06"}, {"s": "الفعاليات والورش", "t": "أخلاقيات واستخدامات الذكاء الاصطناعي في البحث العلمي", "m": "24 مايو 2026 — عبر Zoom · ويبينار", "x": "24 مايو 2026 — عبر Zoom ويبينار أخلاقيات واستخدامات الذكاء الاصطناعي في البحث العلمي د. أسماء الوريكات (جامعة البلقاء التطبيقية، الأردن) — 102 مشارك عرض التفاصيل وصور التغطية ضمن الموسم الثقافي «أملك للمعرفة» بالتعاون مع مركز سبائك للتعليم والتدريب. التسجيل متاح في مكتبة التسجيلات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#webinar-ai-ethics-2026-05"}, {"s": "الفعاليات والورش", "t": "جلسة تركيز «الإبداع والابتكار بين الأمس واليوم» ضمن رحلة «البحث عن المبتكرين»", "m": "30 أبريل 2026 — إنجاز البحرين، أم الحصم · جلسة", "x": "30 أبريل 2026 — إنجاز البحرين، أم الحصم جلسة جلسة تركيز «الإبداع والابتكار بين الأمس واليوم» ضمن رحلة «البحث عن المبتكرين» هيئة ملهمون الشبابية بالشراكة مع الجمعية ومركز الجزيرة الثقافي — إدارة سارة يوسف عرض التفاصيل وصور التغطية جلسة حوارية حول الإبداع والابتكار. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#focus-creativity-2026-04"}, {"s": "الفعاليات والورش", "t": "ورشة «رحلة البحث العلمي في مؤتمرات المكتبات: من التجربة إلى المعرفة»", "m": "18 أبريل 2026 — أكاديمية الأسياد للتدريب والاستشارات، توبلي · ورشة", "x": "18 أبريل 2026 — أكاديمية الأسياد للتدريب والاستشارات، توبلي ورشة ورشة «رحلة البحث العلمي في مؤتمرات المكتبات: من التجربة إلى المعرفة» أ. معصومة يوسف عرض التفاصيل وصور التغطية ورشة حضورية في إعداد البحوث العلمية لمؤتمرات المكتبات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#workshop-research-journey-2026-04"}, {"s": "الفعاليات والورش", "t": "ورشة «إعداد المستخلص العلمي للبحوث»", "m": "28 فبراير 2026 — مقهى 7T، السيف · ورشة", "x": "28 فبراير 2026 — مقهى 7T، السيف ورشة ورشة «إعداد المستخلص العلمي للبحوث» د. أحمد عطية الموالي عرض التفاصيل وصور التغطية ورشة للباحثين من أعضاء الجمعية بمقاعد محدودة. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#workshop-abstract-2026-02"}, {"s": "الفعاليات والورش", "t": "الجمعية العمومية والغبقة الرمضانية السنوية 2026", "m": "25 فبراير 2026 — قاعة صحيفة الأيام، الجنبية · فعالية", "x": "25 فبراير 2026 — قاعة صحيفة الأيام، الجنبية فعالية الجمعية العمومية والغبقة الرمضانية السنوية 2026 بمشاركة رئيس وأعضاء مجلس الإدارة والأعضاء عرض التفاصيل وصور التغطية تلاوة أ. محمد المولاني، كلمة رئيس مجلس الإدارة، التقريران الأدبي والمالي، مناقشة تحديثات النظام الأساسي، تكريم الأعضاء المتميزين والمكتبيين المتقاعدين وأبناء المكتبيين المتفوقين، مسابقة ثقافية وسحور. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#general-assembly-ghabqa-2026"}, {"s": "الفعاليات والورش", "t": "الزيارات السنوية للمجالس الرمضانية", "m": "ليلة 22 فبراير 2026 · زيارة", "x": "ليلة 22 فبراير 2026 زيارة الزيارات السنوية للمجالس الرمضانية بمشاركة رئيس وأعضاء مجلس الإدارة عرض التفاصيل وصور التغطية زيارات لمجالس د. عباس القصاب، السيد حمزة الموسوي، أ. حسن المدهون، وأ. يوسف الشيخ. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#majlis-visits-2026"}, {"s": "الفعاليات والورش", "t": "الأرشيفات السمعية ودورها في حفظ الذاكرة", "m": "10 فبراير 2026 — عبر Zoom · ويبينار", "x": "10 فبراير 2026 — عبر Zoom ويبينار الأرشيفات السمعية ودورها في حفظ الذاكرة د. فرح سبيتي — أكثر من 170 مشاركًا عرض التفاصيل وصور التغطية ضمن الموسم الثقافي «أملك للمعرفة» بالتعاون مع مركز سبائك للتعليم والتدريب. التسجيل متاح في مكتبة التسجيلات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#webinar-audio-archives-2026-02"}, {"s": "الفعاليات والورش", "t": "ماراثون «أقرأ» — النسخة الخامسة", "m": "5–7 فبراير 2026 · مبادرة", "x": "5–7 فبراير 2026 مبادرة ماراثون «أقرأ» — النسخة الخامسة تنظيم مركز الملك عبد العزيز الثقافي العالمي «إثراء» — مثّلت مكتبة الجامعة الخليجية البحرين لأول مرة عرض التفاصيل وصور التغطية شاركت 54 مكتبة من 14 دولة عربية، وقرأت مبادرة القرّاء البحرينيون 21,425 صفحة، برسالة بيئية: شجرة مقابل كل 100 صفحة. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#aqr-marathon-2026"}, {"s": "الفعاليات والورش", "t": "إدارة الابتكار في مؤسسات المعلومات وفقًا للمواصفة 56001:2024", "m": "27 يناير 2026 — عبر Zoom · ويبينار", "x": "27 يناير 2026 — عبر Zoom ويبينار إدارة الابتكار في مؤسسات المعلومات وفقًا للمواصفة 56001:2024 د. عصام عبيد — أكثر من 120 مشاركًا عرض التفاصيل وصور التغطية افتتاح الموسم الثقافي «أملك للمعرفة» بالتعاون مع مركز سبائك للتعليم والتدريب. التسجيل متاح في مكتبة التسجيلات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#webinar-innovation-2026-01"}, {"s": "الفعاليات والورش", "t": "سلسلة محاضرات مركز عيسى الثقافي (المكتبة الوطنية) بالتعاون مع الجمعية", "m": "على مدار عام 2025 — عبر Zoom غالبًا · سلسلة محاضرات", "x": "على مدار عام 2025 — عبر Zoom غالبًا سلسلة محاضرات سلسلة محاضرات مركز عيسى الثقافي (المكتبة الوطنية) بالتعاون مع الجمعية محاضرات حول الهوية الوطنية والمكتبات عرض التفاصيل وصور التغطية التحول الرقمي والحفاظ على التراث الفكري، الريادة والابتكار في المكتبات، المكتبات وتحديات الملكية الفكرية، استراتيجية المحيط الأزرق تسويقيًا، حماية وصيانة التراث الثقافي، دور أخصائي المكتبات في تعزيز الهوية الوطنية، القراءة والهوية الوطنية، المكتبات الوطنية والجامعية والمدرسية والعامة والهوية الوطنية، وورشة الرقمنة والذكاء الاصطناعي في حفظ المخطوطات. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#icc-lectures-2025"}, {"s": "الفعاليات والورش", "t": "المؤتمر السنوي 36 للاتحاد العربي للمكتبات والمعلومات «اعلم» — الدوحة", "m": "23–25 نوفمبر 2025 — الدوحة · مؤتمر", "x": "23–25 نوفمبر 2025 — الدوحة مؤتمر المؤتمر السنوي 36 للاتحاد العربي للمكتبات والمعلومات «اعلم» — الدوحة وفد البحرين برئاسة أ. حسين أحمد السماك عرض التفاصيل وصور التغطية «العدالة الرقمية ومؤسسات المعلومات العربية» بتنظيم مكتبة قطر الوطنية. أدار السماك الجلسة العلمية العاشرة وانتُخب عضوًا بالمكتب التنفيذي للاتحاد، وقدّمت معصومة يوسف ورقة عن دور المكتبيين في التحول الرقمي. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#afli-doha-2025"}, {"s": "الفعاليات والورش", "t": "أسبوع ومؤتمر الاستدامة 2025", "m": "16–17 نوفمبر 2025 — الجامعة الخليجية، فندق ذي آرت أمواج · مؤتمر", "x": "16–17 نوفمبر 2025 — الجامعة الخليجية، فندق ذي آرت أمواج مؤتمر أسبوع ومؤتمر الاستدامة 2025 مشاركة أ. حسين أحمد السماك وأ. يوسف الشيخ عرض التفاصيل وصور التغطية مشاركة حول المكتبات وأهداف التنمية المستدامة. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#sustainability-2025"}, {"s": "الفعاليات والورش", "t": "زيارة معرض الرياض الدولي للكتاب 2025", "m": "10 أكتوبر 2025 — الرياض · زيارة", "x": "10 أكتوبر 2025 — الرياض زيارة زيارة معرض الرياض الدولي للكتاب 2025 بالتعاون مع مواصلات الهدى عرض التفاصيل وصور التغطية رحلة منظمة لأعضاء الجمعية إلى معرض الرياض الدولي للكتاب. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#riyadh-book-fair-2025"}, {"s": "الفعاليات والورش", "t": "المؤتمر الخليجي الثاني للملكية الفكرية", "m": "5 أكتوبر 2025 — فندق الخليج · مؤتمر", "x": "5 أكتوبر 2025 — فندق الخليج مؤتمر المؤتمر الخليجي الثاني للملكية الفكرية مشاركة أ. حسين أحمد السماك عرض التفاصيل وصور التغطية مشاركة الجمعية في المؤتمر الخليجي الثاني للملكية الفكرية. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#ip-conference-2025"}, {"s": "الفعاليات والورش", "t": "المؤتمر والمعرض السنوي 28 لجمعية المكتبات المتخصصة – فرع الخليج العربي", "m": "16–18 سبتمبر 2025 — جدة · مؤتمر", "x": "16–18 سبتمبر 2025 — جدة مؤتمر المؤتمر والمعرض السنوي 28 لجمعية المكتبات المتخصصة – فرع الخليج العربي وفد الجمعية: حسين السماك، محمد غالي، محمد الوردي، عذراء العلوي، زينب الشيخ، ليلى عيسى عرض التفاصيل وصور التغطية وفي الختام حُلّت الجمعية وأُنشئت الجمعية الخليجية للمكتبات والمعلومات والأرشيف وانتُخب مجلسها بعضوية عذراء العلوي عن البحرين. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#sla-gulf-jeddah-2025"}, {"s": "الفعاليات والورش", "t": "مبادرة «في بلدنا مكتبات»", "m": "أُطلقت أغسطس 2025 · مبادرة", "x": "أُطلقت أغسطس 2025 مبادرة مبادرة «في بلدنا مكتبات» سلسلة تعريفية من الجمعية عرض التفاصيل وصور التغطية سلسلة تعريفية بمكتبات البحرين ودورها المجتمعي. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#in-our-country-libraries-2025"}, {"s": "الفعاليات والورش", "t": "ندوة «التكامل بين الجمعيات المتخصصة والمكتبات ومراكز الإفلا الإقليمي»", "m": "29 يوليو 2025 — إثراء، السعودية · ندوة", "x": "29 يوليو 2025 — إثراء، السعودية ندوة ندوة «التكامل بين الجمعيات المتخصصة والمكتبات ومراكز الإفلا الإقليمي» حضر عن الجمعية أ. حسين أحمد السماك وأ. علي آل مبارك عرض التفاصيل وصور التغطية بدعوة من جمعية المكتبات المتخصصة فرع الخليج بالتعاون مع إثراء والإفلا. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#ithra-ifla-seminar-2025"}, {"s": "الفعاليات والورش", "t": "دورة «مدخل للأرشفة وإدارتها»", "m": "22 يونيو 2025 — متحف البحرين الوطني · دورة", "x": "22 يونيو 2025 — متحف البحرين الوطني دورة دورة «مدخل للأرشفة وإدارتها» تقديم سليمان بن صالح الراشدي (عُمان) — أكثر من 60 مشاركًا عرض التفاصيل وصور التغطية تنظيم الجمعية بالتعاون مع وزارة التنمية الاجتماعية، ووُصفت بالأولى من نوعها في البحرين. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#archiving-course-2025"}, {"s": "الفعاليات والورش", "t": "«البحرين تقرأ 2025»", "m": "21–27 أبريل 2025 — قاعة عيسى بن سلمان الثقافية، العدلية · مبادرة", "x": "21–27 أبريل 2025 — قاعة عيسى بن سلمان الثقافية، العدلية مبادرة «البحرين تقرأ 2025» تنظيم نادي الخريجين بالتعاون مع الجمعية — افتتحها رئيس مجلس الشورى علي بن صالح الصالح عرض التفاصيل وصور التغطية معرض بيع كتب بمشاركة 11 مكتبة، تدشين 7 كتب لمؤلفين بحرينيين، أكثر من 40 فعالية، وتكريم المشاركين في 12 مايو 2025. من فعالياتها ندوة «تعزيز الوعي بأهمية الكتاب وحقوق المؤلف» ومناقشة كتاب «مكتباتهم». صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#bahrain-reads-2025"}, {"s": "الفعاليات والورش", "t": "الغبقة الرمضانية وتدشين كتاب «جمعية المكتبات والمعلومات البحرينية: ثلاثون عامًا من الإنجازات 1994–2024»", "m": "5 مارس 2025 — مطعم باتيو، السيف · فعالية", "x": "5 مارس 2025 — مطعم باتيو، السيف فعالية الغبقة الرمضانية وتدشين كتاب «جمعية المكتبات والمعلومات البحرينية: ثلاثون عامًا من الإنجازات 1994–2024» إعداد د. منصور محمد سرحان، المؤسس والرئيس الفخري — جمع وتنسيق د. عباس حسن القصاب وأ. حسين أحمد السماك عرض التفاصيل وصور التغطية تدشين الكتاب التوثيقي لمسيرة الجمعية في ثلاثين عامًا ضمن الغبقة الرمضانية السنوية. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#ghabqa-book30-2025"}, {"s": "الفعاليات والورش", "t": "ملتقى مصادر التعلم الرقمية: الفرص والتحديات", "m": "26–27 فبراير 2025 — المنامة · ملتقى", "x": "26–27 فبراير 2025 — المنامة ملتقى ملتقى مصادر التعلم الرقمية: الفرص والتحديات أدار أ. حسين أحمد السماك جلسة إدارة المعرفة، وقدّمت أ. معصومة يوسف ورشة الكفايات التقنية عرض التفاصيل وصور التغطية تنظيم مكتب التربية العربي لدول الخليج ووزارة التربية والتعليم. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#learning-resources-forum-2025"}, {"s": "الفعاليات والورش", "t": "اجتماع الجمعية العمومية وانتخاب مجلس إدارة الدورة 16 (2025/2026)", "m": "14 يناير 2025 — أسرة الأدباء والكتاب، الزنج · فعالية", "x": "14 يناير 2025 — أسرة الأدباء والكتاب، الزنج فعالية اجتماع الجمعية العمومية وانتخاب مجلس إدارة الدورة 16 (2025/2026) شعار الدورة: «شراكة لتحقيق التميز المؤسسي» عرض التفاصيل وصور التغطية انتخاب مجلس إدارة الدورة السادسة عشرة برئاسة أ. حسين أحمد السماك. صور التغطية داخل الموقع — اضغط أي صورة لتكبيرها.", "u": "events.html#board-election-2025"}, {"s": "أخبار الجمعية", "t": "اليوم العالمي للغة العربية", "m": "18 ديسمبر 2026 · تهنئة", "x": "18 ديسمبر 2026 تهنئة اليوم العالمي للغة العربية تهنئة الجمعية بمناسبة اليوم العالمي للغة العربية، وبوست توعوي عن دور المكتبات في التكافؤ اللغوي.", "u": "news.html#news-01"}, {"s": "أخبار الجمعية", "t": "الأعياد الوطنية وعيد الجلوس 27", "m": "ديسمبر 2026 · تهنئة", "x": "ديسمبر 2026 تهنئة الأعياد الوطنية وعيد الجلوس 27 تهنئة الجمعية بمناسبة الأعياد الوطنية لمملكة البحرين وعيد الجلوس السابع والعشرين.", "u": "news.html#news-02"}, {"s": "أخبار الجمعية", "t": "يوم المرأة البحرينية", "m": "1 ديسمبر 2026 · تهنئة", "x": "1 ديسمبر 2026 تهنئة يوم المرأة البحرينية تهنئة الجمعية بمناسبة يوم المرأة البحرينية.", "u": "news.html#news-03"}, {"s": "أخبار الجمعية", "t": "اليوم العالمي للمكتبات", "m": "24 أكتوبر 2026 · تهنئة", "x": "24 أكتوبر 2026 تهنئة اليوم العالمي للمكتبات تهنئة الجمعية بمناسبة اليوم العالمي للمكتبات.", "u": "news.html#news-04"}, {"s": "أخبار الجمعية", "t": "اليوم العربي للمكتبات المدرسية", "m": "19 أكتوبر 2026 · تهنئة", "x": "19 أكتوبر 2026 تهنئة اليوم العربي للمكتبات المدرسية تهنئة الجمعية بمناسبة اليوم العربي للمكتبات المدرسية.", "u": "news.html#news-05"}, {"s": "أخبار الجمعية", "t": "يوم المعلم العالمي", "m": "5 أكتوبر 2026 · تهنئة", "x": "5 أكتوبر 2026 تهنئة يوم المعلم العالمي تهنئة الجمعية بمناسبة يوم المعلم العالمي.", "u": "news.html#news-06"}, {"s": "أخبار الجمعية", "t": "تعزية بوفاة الشيخ أحمد بن عبد الله آل خليفة", "m": "سبتمبر 2026 · تعزية", "x": "سبتمبر 2026 تعزية تعزية بوفاة الشيخ أحمد بن عبد الله آل خليفة تقدّمت الجمعية بخالص التعازي بوفاة الشيخ أحمد بن عبد الله آل خليفة.", "u": "news.html#news-07"}, {"s": "أخبار الجمعية", "t": "المولد النبوي الشريف", "m": "أغسطس 2026 · تهنئة", "x": "أغسطس 2026 تهنئة المولد النبوي الشريف تهنئة الجمعية بمناسبة المولد النبوي الشريف.", "u": "news.html#news-08"}, {"s": "أخبار الجمعية", "t": "تكريم رئيس الجمعية ضمن قادة المعرفة والمعلومات في البحرين 2026", "m": "يونيو 2026 · خبر", "x": "يونيو 2026 خبر تكريم رئيس الجمعية ضمن قادة المعرفة والمعلومات في البحرين 2026 كرّمت مجلة Global Success Review رئيس مجلس إدارة الجمعية أ. حسين أحمد السماك ضمن قادة المعرفة والمعلومات في البحرين لعام 2026.", "u": "news.html#news-09"}, {"s": "أخبار الجمعية", "t": "لقاء تلفزيون البحرين مع الرئيس الفخري حول تاريخ المكتبات في البحرين", "m": "يونيو 2026 · خبر", "x": "يونيو 2026 خبر لقاء تلفزيون البحرين مع الرئيس الفخري حول تاريخ المكتبات في البحرين استضاف تلفزيون البحرين د. منصور محمد سرحان، مؤسس الجمعية ورئيسها الفخري، للحديث عن تاريخ المكتبات في البحرين.", "u": "news.html#news-10"}, {"s": "أخبار الجمعية", "t": "دعوة الأعضاء لتقييم البرامج التدريبية", "m": "14 يونيو 2026 · خبر", "x": "14 يونيو 2026 خبر دعوة الأعضاء لتقييم البرامج التدريبية دعت الجمعية أعضاءها إلى تقييم برامجها التدريبية تطويرًا لخططها القادمة.", "u": "news.html#news-11"}, {"s": "أخبار الجمعية", "t": "اليوم العالمي للأرشيف — «الأرشيف من أجل العدالة»", "m": "9 يونيو 2026 · تهنئة", "x": "9 يونيو 2026 تهنئة اليوم العالمي للأرشيف — «الأرشيف من أجل العدالة» تهنئة الجمعية بمناسبة اليوم العالمي للأرشيف تحت شعار «الأرشيف من أجل العدالة».", "u": "news.html#news-12"}, {"s": "أخبار الجمعية", "t": "عيد الأضحى المبارك", "m": "مايو 2026 · تهنئة", "x": "مايو 2026 تهنئة عيد الأضحى المبارك تهنئة الجمعية بمناسبة عيد الأضحى المبارك.", "u": "news.html#news-13"}, {"s": "أخبار الجمعية", "t": "تهنئة أ. محمد راشد غالي بتعيينه مديرًا لإدارة مكتبة جامعة البحرين", "m": "مايو 2026 · تهنئة", "x": "مايو 2026 تهنئة تهنئة أ. محمد راشد غالي بتعيينه مديرًا لإدارة مكتبة جامعة البحرين هنّأت الجمعية أ. محمد راشد غالي بمناسبة تعيينه مديرًا لإدارة مكتبة جامعة البحرين.", "u": "news.html#news-14"}, {"s": "أخبار الجمعية", "t": "تهنئة أ. حسين محمد الفردان بانتخابه عضوًا بلجنة إدارة المعلومات والمعرفة بالاتحاد العربي", "m": "مايو 2026 · تهنئة", "x": "مايو 2026 تهنئة تهنئة أ. حسين محمد الفردان بانتخابه عضوًا بلجنة إدارة المعلومات والمعرفة بالاتحاد العربي هنّأت الجمعية أ. حسين محمد الفردان بانتخابه عضوًا بلجنة إدارة المعلومات والمعرفة بالاتحاد العربي للمكتبات والمعلومات «اعلم».", "u": "news.html#news-15"}, {"s": "أخبار الجمعية", "t": "اليوم العالمي للعمال", "m": "1 مايو 2026 · تهنئة", "x": "1 مايو 2026 تهنئة اليوم العالمي للعمال تهنئة الجمعية بمناسبة اليوم العالمي للعمال.", "u": "news.html#news-16"}, {"s": "أخبار الجمعية", "t": "اليوم العالمي للكتاب وحقوق المؤلف", "m": "23 أبريل 2026 · تهنئة", "x": "23 أبريل 2026 تهنئة اليوم العالمي للكتاب وحقوق المؤلف تهنئة الجمعية بمناسبة اليوم العالمي للكتاب وحقوق المؤلف.", "u": "news.html#news-17"}, {"s": "أخبار الجمعية", "t": "اليوم العالمي لكتاب الطفل", "m": "2 أبريل 2026 · تهنئة", "x": "2 أبريل 2026 تهنئة اليوم العالمي لكتاب الطفل تهنئة الجمعية بمناسبة اليوم العالمي لكتاب الطفل.", "u": "news.html#news-18"}, {"s": "أخبار الجمعية", "t": "يوم الشباب البحريني", "m": "25 مارس 2026 · تهنئة", "x": "25 مارس 2026 تهنئة يوم الشباب البحريني تهنئة الجمعية بمناسبة يوم الشباب البحريني.", "u": "news.html#news-19"}, {"s": "أخبار الجمعية", "t": "اليوم العربي للمكتبات", "m": "10 مارس 2026 · تهنئة", "x": "10 مارس 2026 تهنئة اليوم العربي للمكتبات تهنئة الجمعية بمناسبة اليوم العربي للمكتبات.", "u": "news.html#news-20"}, {"s": "أخبار الجمعية", "t": "لقاء النائب د. منير سرور مع رئيس الجمعية لبحث تطوير المكتبات العامة", "m": "17 فبراير 2026 · خبر", "x": "17 فبراير 2026 خبر لقاء النائب د. منير سرور مع رئيس الجمعية لبحث تطوير المكتبات العامة بحث اللقاء تطوير المكتبات العامة وإنشاء بنك وطني للمعرفة.", "u": "news.html#news-21"}, {"s": "أخبار الجمعية", "t": "موافقة مجلس النواب على مقترح تطوير مراكز مصادر المعرفة", "m": "27 يناير 2026 · خبر", "x": "27 يناير 2026 خبر موافقة مجلس النواب على مقترح تطوير مراكز مصادر المعرفة وافق مجلس النواب على مقترح تطوير مراكز مصادر المعرفة بحضور رئيس الجمعية دعمًا للمقترح.", "u": "news.html#news-22"}, {"s": "أخبار الجمعية", "t": "دعوة الأعضاء لتقديم أنشطة واقتراح فعاليات", "m": "14 يناير 2026 · خبر", "x": "14 يناير 2026 خبر دعوة الأعضاء لتقديم أنشطة واقتراح فعاليات دعت الجمعية أعضاءها إلى تقديم الأنشطة واقتراح الفعاليات لبرنامجها الثقافي.", "u": "news.html#news-23"}, {"s": "أخبار الجمعية", "t": "اختيار زينب الشيخ ضمن أعضاء المكتب الإقليمي للإفلا للشرق الأوسط وشمال أفريقيا", "m": "1 ديسمبر 2025 · خبر", "x": "1 ديسمبر 2025 خبر اختيار زينب الشيخ ضمن أعضاء المكتب الإقليمي للإفلا للشرق الأوسط وشمال أفريقيا اختيرت زينب الشيخ ضمن أعضاء المكتب الإقليمي للاتحاد الدولي لجمعيات ومؤسسات المكتبات «إفلا» للشرق الأوسط وشمال أفريقيا.", "u": "news.html#news-24"}, {"s": "أخبار الجمعية", "t": "انتخاب رئيس الجمعية عضوًا بالمكتب التنفيذي للاتحاد العربي للمكتبات والمعلومات", "m": "نوفمبر 2025 · خبر", "x": "نوفمبر 2025 خبر انتخاب رئيس الجمعية عضوًا بالمكتب التنفيذي للاتحاد العربي للمكتبات والمعلومات انتُخب أ. حسين أحمد السماك عضوًا بالمكتب التنفيذي للاتحاد العربي للمكتبات والمعلومات «اعلم» خلال مؤتمر الدوحة، في سابقة بحرينية.", "u": "news.html#news-25"}, {"s": "أخبار الجمعية", "t": "تهاني تعيينات مهنية لأعضاء الجمعية", "m": "2025 · تهنئة", "x": "2025 تهنئة تهاني تعيينات مهنية لأعضاء الجمعية زهرة الدلال مديرًا للإرشاد ومصادر المعرفة بوزارة التربية والتعليم، وأحمد المناعي رئيسًا لمركز الأرشيف الوطني، وفوز الطالب محمد جاسم مبارك بالمركز الثاني في تحدي القراءة العربي بإشراف عضوة الجمعية زينب العويناتي.", "u": "news.html#news-26"}, {"s": "مكتبة التسجيلات", "t": "التسويق الإلكتروني في المكتبات ومراكز المعلومات", "m": "نوفمبر 2026 · الدكتورة أمل محمد المغربي", "x": "التسويق الإلكتروني في المكتبات ومراكز المعلومات الدكتورة أمل محمد المغربي نوفمبر 2026 تسجيل محاضرة ويبينار", "u": "recordings.html#video=CNcFsKZwpvA"}, {"s": "مكتبة التسجيلات", "t": "تطور الذكاء الاصطناعي في التعليم الأكاديمي والبحث العلمي: مع إضاءة على الدور المرتقب للمكتبة الجامعية", "m": "أكتوبر 2026 · الدكتور عماد بشير", "x": "تطور الذكاء الاصطناعي في التعليم الأكاديمي والبحث العلمي: مع إضاءة على الدور المرتقب للمكتبة الجامعية الدكتور عماد بشير أكتوبر 2026 تسجيل محاضرة ويبينار", "u": "recordings.html#video=0hMdlcqzeW8"}, {"s": "مكتبة التسجيلات", "t": "حضور أم استعراض مهني؟ أخصائي المعلومات في العصر الرقمي", "m": "سبتمبر 2026 · الأستاذة وضحة أحمد", "x": "حضور أم استعراض مهني؟ أخصائي المعلومات في العصر الرقمي الأستاذة وضحة أحمد سبتمبر 2026 تسجيل محاضرة ويبينار", "u": "recordings.html#video=G_68qxW_vpA"}, {"s": "مكتبة التسجيلات", "t": "الذكاء الاصطناعي كأداة للتحليل المعلوماتي", "m": "أغسطس 2026 · الدكتور عبدالله مشورة", "x": "الذكاء الاصطناعي كأداة للتحليل المعلوماتي الدكتور عبدالله مشورة أغسطس 2026 تسجيل محاضرة ويبينار", "u": "recordings.html#video=diW_BelFN5o"}, {"s": "مكتبة التسجيلات", "t": "حوكمة البيانات في مؤسسات المعلومات", "m": "يوليو 2026 · الدكتورة إنتصار الكيال", "x": "حوكمة البيانات في مؤسسات المعلومات الدكتورة إنتصار الكيال يوليو 2026 تسجيل محاضرة ويبينار", "u": "recordings.html#video=8TQ6LtFKI4w"}, {"s": "مكتبة التسجيلات", "t": "أرشفة الصور الفوتوغرافية: الحقوق والذاكرة والمستقبل", "m": "يونيو 2026 · الأستاذ أحمد عبيد", "x": "أرشفة الصور الفوتوغرافية: الحقوق والذاكرة والمستقبل الأستاذ أحمد عبيد يونيو 2026 تسجيل محاضرة ويبينار", "u": "recordings.html#video=cvjI-kDz2SI"}, {"s": "مكتبة التسجيلات", "t": "أخلاقيات واستخدامات الذكاء الاصطناعي في البحث العلمي", "m": "مايو 2026 · الدكتورة أسماء الوريكات", "x": "أخلاقيات واستخدامات الذكاء الاصطناعي في البحث العلمي الدكتورة أسماء الوريكات مايو 2026 تسجيل محاضرة ويبينار", "u": "recordings.html#video=ramLE-ODjvo"}, {"s": "مكتبة التسجيلات", "t": "الأرشيفات السمعية ودورها في حفظ الذاكرة", "m": "فبراير 2026 · الدكتورة فرح سبيتي", "x": "الأرشيفات السمعية ودورها في حفظ الذاكرة الدكتورة فرح سبيتي فبراير 2026 تسجيل محاضرة ويبينار", "u": "recordings.html#video=gOCwyK7KaO4"}, {"s": "مكتبة التسجيلات", "t": "إدارة الابتكار في مؤسسات المعلومات وفقًا للمواصفة 56001:2024", "m": "يناير 2026 · الدكتور عصام عبيد", "x": "إدارة الابتكار في مؤسسات المعلومات وفقًا للمواصفة 56001:2024 الدكتور عصام عبيد يناير 2026 تسجيل محاضرة ويبينار", "u": "recordings.html#video=Db9gYfEhmls"}, {"s": "مكتبة التسجيلات", "t": "اليوم 5 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 5", "m": "أكتوبر 2024", "x": "اليوم 5 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 5  أكتوبر 2024 تسجيل محاضرة ويبينار", "u": "recordings.html#video=ZkMicWlkULQ"}, {"s": "مكتبة التسجيلات", "t": "اليوم 4 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 4", "m": "أكتوبر 2024", "x": "اليوم 4 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 4  أكتوبر 2024 تسجيل محاضرة ويبينار", "u": "recordings.html#video=mBARXHePY4Y"}, {"s": "مكتبة التسجيلات", "t": "اليوم 3 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 3", "m": "أكتوبر 2024", "x": "اليوم 3 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 3  أكتوبر 2024 تسجيل محاضرة ويبينار", "u": "recordings.html#video=sOBATW-e7cM"}, {"s": "مكتبة التسجيلات", "t": "اليوم 2 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 2", "m": "أكتوبر 2024", "x": "اليوم 2 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 2  أكتوبر 2024 تسجيل محاضرة ويبينار", "u": "recordings.html#video=31me22TQrXk"}, {"s": "مكتبة التسجيلات", "t": "اليوم 1 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 1", "m": "أكتوبر 2024", "x": "اليوم 1 من ورشة العمل التخصصية بعنوان فنيات الفهرسة والتصنيف | part 1  أكتوبر 2024 تسجيل محاضرة ويبينار", "u": "recordings.html#video=wXZPz2tgcQw"}, {"s": "مكتبة التسجيلات", "t": "8 نصائح لقراءة أي كتاب", "m": "مايو 2024 · الأستاذ حسن المدهون", "x": "8 نصائح لقراءة أي كتاب الأستاذ حسن المدهون مايو 2024 تسجيل محاضرة ويبينار", "u": "recordings.html#video=6df_8WqBM2Q"}, {"s": "مكتبة التسجيلات", "t": "ورشة عمل الاتجاهات الحديثة في تصنيف ديوي العشري - اليوم الثاني", "m": "2021", "x": "ورشة عمل الاتجاهات الحديثة في تصنيف ديوي العشري - اليوم الثاني  2021 تسجيل محاضرة ويبينار", "u": "recordings.html#video=tllsb1tBdQU"}, {"s": "مكتبة التسجيلات", "t": "ورشة عمل الاتجاهات الحديثة في تصنيف ديوي العشري - اليوم الأول", "m": "2021", "x": "ورشة عمل الاتجاهات الحديثة في تصنيف ديوي العشري - اليوم الأول  2021 تسجيل محاضرة ويبينار", "u": "recordings.html#video=SyKIHGQWuWk"}, {"s": "مكتبة التسجيلات", "t": "ورشة عمل حول أساسيات استخدام برنامج زووم (Zoom)", "m": "2021", "x": "ورشة عمل حول أساسيات استخدام برنامج زووم (Zoom)  2021 تسجيل محاضرة ويبينار", "u": "recordings.html#video=R9BPYHDJgl4"}, {"s": "مكتبة التسجيلات", "t": "محاضرة دور المكتبات في الوصول الحر للمعلومات في زمن التحول الإلكتروني للمؤسسات الأكاديمية", "m": "2021", "x": "محاضرة دور المكتبات في الوصول الحر للمعلومات في زمن التحول الإلكتروني للمؤسسات الأكاديمية  2021 تسجيل محاضرة ويبينار", "u": "recordings.html#video=XOeOQEoD_Nk"}, {"s": "مكتبة التسجيلات", "t": "مقابلة الدكتور عباس القصاب حول الملتقى العلمي الأول مع إذاعة مملكة البحرين", "m": "2020 · مقابلة مع الدكتور عباس القصاب", "x": "مقابلة الدكتور عباس القصاب حول الملتقى العلمي الأول مع إذاعة مملكة البحرين مقابلة مع الدكتور عباس القصاب 2020 تسجيل محاضرة ويبينار", "u": "recordings.html#video=KdUTc5-BzfE"}, {"s": "مكتبة التسجيلات", "t": "كنوز المكتبة", "m": "يناير 2020", "x": "كنوز المكتبة  يناير 2020 تسجيل محاضرة ويبينار", "u": "recordings.html#video=3Y86pkpkWjU"}, {"s": "الموارد", "t": "حاسبة كتر المؤلف", "m": "أداة عملية", "x": "حاسبة كتر المؤلف احسب رقم كتر للمؤلفين العرب وفق جدول جامعة بيروت الأمريكية، مع خطوات الحساب ونسخ فوري للنتيجة. أداة عملية", "u": "resources.html?q=حاسبة كتر المؤلف"}, {"s": "الموارد", "t": "تنزيل شهادات حضور المحاضرات والورش", "m": "أداة عملية", "x": "تنزيل شهادات حضور المحاضرات والورش اكتب اسمك كما تريده أن يظهر على الشهادة، ونزّلها مباشرة بصيغة صورة أو PDF من هاتفك أو حاسوبك. أداة عملية", "u": "resources.html?q=تنزيل شهادات حضور المحاضرات والورش"}, {"s": "صفحات الموقع", "t": "الصفحة الرئيسية", "m": "صفحة", "x": "نصل المعرفة بالمجتمع، ونطوّر مهنة المكتبات منذ عام 1994  آخر الأخبار والفعاليات نعمل مع منظومة المعرفة في البحرين والعالم كن جزءًا من مجتمع يطوّر مهنة المكتبات في البحرين أول جمعية متخصصة بالمكتبات والمعلومات في الخليج العربي نصل المعرفة بالمجتمع، ونطوّر مهنة المكتبات منذ عام 1994 منصة مهنية عربية لأخصائيي المكتبات والمعلومات في البحرين: عضوية مجانية تفتح لك أبواب التطوير، ورش ومؤتمرات على مدار العام، شهادات حضور فورية، وموارد عملية تخدمك في عملك اليومي. انضم إلى الجمعية مجانًا شاهد مكتبة التسجيلات ابحث في كل موقع الجمعية بحث جرّب البحث: اكتب «ذكاء اصطناعي» أو «فهرسة» وستظهر لك النتائج مباشرة. 1994 عام التأسيس مجتمع مهني واحد أخصائيو مكتبات مدرسية وجامعية وعامة وأرشيف، يجمعهم التطوير المهني وتبادل الخبرات. خدمات الجمعية  تعرّف على مزايا العضوية 01 العضوية عضوية مجانية بالكامل بفئات تناسب الأفراد والطلبة والمؤسسات، تفتح لك الورش والموارد الحصرية. انضم مجانًا ← 02 الفعاليات والورش تقويم سنوي من الورش والمحاضرات والمؤتمرات، حضوريًا وعن بُعد، مع تسجيل إلكتروني سريع. تصفح التقويم ← 03 تنزيل الشهادات بعد كل محاضرة أو ورشة، اكتب اسمك ونزّل شهادة حضورك مباشرة بصيغة صورة أو PDF. نزّل شهادتك ← 04 الموارد المهنية أدلة إرشادية ودراسات وأدوات عملية مثل حاسبة كتر المؤلف، قابلة للبحث والتصفية. استكشف الموارد ← من الجمعية آخر الأخبار والفعاليات كل الفعاليات كل أخبار الجمعية 18 ديسمبر 2026 تهنئة اليوم العالمي للغة العربية ← 30 نوفمبر – 2 ديسمبر 2026 مؤتمر المؤتمر السنوي 37 للاتحاد العربي للمكتبات والمعلومات «اعلم» — الرباط ← ديسمبر 2026 تهنئة الأعياد الوطنية وعيد الجلوس 27 ← 1 ديسمبر 2026 تهنئة يوم المرأة البحرينية ← 25 نوفمبر 2026 — جامعة بوليتكنك البحرين ورشة ورشة «كيف تقرأ كتابًا وتلخصه» ضمن معرض الكتاب بجامعة بوليتكنك البحرين ← 32 + عامًا من العمل المهني 850 + عضو من مختلف القطاعات 240 + ورشة ومحاضرة منظمة 60 + مكتبة ومؤسسة شريكة أرقام توضيحية في النموذج الأولي، تُحدّث بالأرقام الرسمية عند الإطلاق. شركاء وجهات صديقة نعمل مع منظومة المعرفة في البحرين والعالم IFLA الاتحاد العربي للمكتبات والمعلومات مركز عيسى الثقافي جامعة البحرين المكتبة الوطنية وزارة التربية والتعليم أسماء توضيحية في النموذج الأولي، تُستبدل بشعارات الشركاء الرسمية بعد اعتمادها. كن جزءًا من مجتمع يطوّر مهنة المكتبات في البحرين انضم إلى الجمعية مجانًا اليوم، وشارك في الورش والملتقيات، واستفد من الموارد المهنية وشبكة زملاء المهنة محليًا وخليجيًا ودوليًا. انضم إلى الجمعية مجانًا استكشف الفعاليات القادمة أو اشترك في النشرة البريدية ليصلك جديد الورش والأخبار اشترك", "u": "index.html"}, {"s": "صفحات الموقع", "t": "أخبار الجمعية", "m": "صفحة", "x": "أخبار الجمعية وتهانيها أخبار الجمعية وتهانيها", "u": "news.html"}, {"s": "صفحات الموقع", "t": "الفعاليات والورش", "m": "صفحة", "x": "فعاليات وورش الجمعية فعاليات وورش الجمعية", "u": "events.html"}, {"s": "صفحات الموقع", "t": "مكتبة التسجيلات", "m": "صفحة", "x": "مكتبة التسجيلات: شاهدها من هنا مكتبة التسجيلات: شاهدها من هنا", "u": "recordings.html"}, {"s": "صفحات الموقع", "t": "الموارد", "m": "صفحة", "x": "الأوراق العلمية وأوراق المؤتمرات الموارد العلمية والمهنية أعمال المؤتمرات والأوراق البحثية. أوراق مؤتمر اعلم 37 أدوات وخدمات", "u": "resources.html"}, {"s": "صفحات الموقع", "t": "العضوية", "m": "صفحة", "x": "عضوية مجانية تنمو معك مهنيًا العضوية عضوية مجانية تنمو معك مهنيًا جميع فئات العضوية مجانية بالكامل وبدون أي رسوم. اختر الفئة المناسبة لك واطّلع على مزاياها مباشرة. العضو العامل العضو الشرفي العضو المنتسب مجانية بدون أي رسوم للمختصين والعاملين في مجالات المكتبات والمعلومات والتوثيق والأرشيف. ابدأ طلب العضوية المجانية العضوية مجانية لجميع الفئات — لا رسوم تسجيل ولا اشتراك سنوي. تطوير مهني مستمر أولوية التسجيل في الورش والمؤتمرات والبرامج التدريبية، وشهادات حضور معتمدة لكل فعالية. شبكة مهنية فاعلة تواصل مع زملاء المهنة في البحرين والخليج، وشارك في اللجان المتخصصة ومجموعات الاهتمام. موارد حصرية للأعضاء أدلة ودراسات وتسجيلات ورش سابقة متاحة في مكتبة الموارد الرقمية الخاصة بالأعضاء. تمثيل محلي ودولي صوت مهني يمثل الأخصائيين أمام الجهات الرسمية، وروابط مع الاتحاد العربي للمكتبات والمعلومات وIFLA.", "u": "membership.html"}, {"s": "صفحات الموقع", "t": "عن الجمعية", "m": "صفحة", "x": "جمعية ثقافية مهنية منذ عام 1994م أبرز الأهداف والمهام النشاطات والعضوية منذ 1994 عن الجمعية جمعية ثقافية مهنية منذ عام 1994م الجمعية البحرينية للمكتبات والمعلومات والأرشيف هي جمعية ثقافية مهنية تأسست في مملكة البحرين عام 1994م، وتُعد أول جمعية وطنية تُعنى بالمكتبات والمعلومات والأرشيف في الخليج العربي. تضم المختصين والعاملين في مجالات المكتبات، المعلومات، التوثيق، والأرشيف. أهدافنا أبرز الأهداف والمهام نشر الوعي وتطوير الخدمات نشر الوعي بأهمية المكتبات ومصادر المعلومات وتشجيع تأسيسها وتطوير خدماتها. رفع كفاءة العاملين رفع كفاءة العاملين عبر التدريب، الندوات، المؤتمرات، واللقاءات العلمية. التعاون والدراسات دعم التعاون بين المكتبات والمؤسسات البحثية، وإعداد الدراسات والببليوغرافيات. الاستشارات والتحول الرقمي تقديم الاستشارات الفنية ومواكبة التحول الرقمي والذكاء الاصطناعي والحوكمة في قطاع المعلومات. نشاطاتنا النشاطات والعضوية العضوية واللجان العضوية واللجان: تشمل فئات عضوية متعددة (مثل العامل، الشرفي، والمنتسب) وتتوزع أعمالها على لجان متخصصة كالتدريب والتطوير، الشؤون الثقافية، والعلاقات العامة. الحضور الإقليمي والمبادرات الحضور الإقليمي والمبادرات: تشارك في مؤتمرات عربية وإقليمية (مثل الاتحاد العربي للمكتبات والمعلومات «اعلم»)، وتنظّم مبادرات قرائية وورش عمل مثل «البحرين تقرأ» وويبينارات معرفية.", "u": "about.html"}, {"s": "صفحات الموقع", "t": "مجلس الإدارة", "m": "صفحة", "x": "مجلس الإدارة رئيس مجلس الإدارة حسين أحمد السماك نائب الرئيس علي حسين آل مبارك أمين السر حسين علي حسن الأمين المالي زينب عباس العالي رؤساء اللجان التدريب والتطوير عقيل خليل المقهوي الإعلام والعلاقات العامة رائد منصور البصري اللجنة الثقافية علي سلمان طلاق اللجنة الاجتماعية يوسف أحمد الشيخ شؤون العضوية إيمان إبراهيم عبد القادر شراكة لتحقيق التميز المؤسسي تاريخ الجمعية التأسيس 1994 اللجنة التأسيسية منصور سرحان رؤساء الجمعية مجالس الإدارة السابقة الدورات حسن المدهون ثلاثون عامًا من الإنجازات وثيقة التأسيس الوثائق قرار الإشهار مواد التأسيس النظام الأساسي قيد ج/13 الجريدة الرسمية آخر قرار قرار رقم 5 لسنة 2026 تعديل النظام الأساسي تعديل اسم الجمعية هيئة البحرين للثقافة والآثار الجريدة الرسمية العدد 3931", "u": "board.html"}, {"s": "صفحات الموقع", "t": "تواصل معنا", "m": "صفحة", "x": "يسعدنا سماعك بيانات التواصل النشرة البريدية تواصل معنا يسعدنا سماعك للاستفسار عن العضوية المجانية أو الفعاليات والورش أو الشراكات، تواصل مع الجمعية البحرينية للمكتبات والمعلومات والأرشيف. بيانات التواصل المقر المنامة، مملكة البحرين X @bliabahrain فيسبوك bliabahrain1 إنستغرام @balia.bah يوتيوب قناة الجمعية على يوتيوب البريد الإلكتروني blia.info94@gmail.com ساعات العمل الأحد – الخميس، 8 صباحًا – 2 ظهرًا النشرة البريدية اشترك ليصلك جديد الورش والفعاليات والأخبار. بريدك الإلكتروني اشترك انضم إلى الجمعية مجانًا", "u": "contact.html"}];
  var SECTION_ORDER = ["أخبار الجمعية","الفعاليات والورش","مكتبة التسجيلات","الموارد","صفحات الموقع"];
  function normAr(s){
    return (s||"").toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g,"")
      .replace(/[إأآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")
      .replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/ء/g,"")
      .replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d);})
      .replace(/\s+/g," ").trim();
  }
  function searchEntry(sec, title, meta, text, url){
    var it = { s: sec, t: title, m: meta, x: text, u: url };
    it._t = normAr(it.t); it._x = normAr(it.t + " " + it.m + " " + it.x + " " + it.s);
    return it;
  }
  function rerunTypedSearch(){
    $$("#searchInput, #globalSearchInput").forEach(function(inp){
      if(inp.value.trim().length >= 2) inp.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  /* resources search entries come from the resources/afliPapers data
     itself, so a new paper or tool is searchable and counted at once */
  SEARCH_INDEX = resources.map(function(r){
      return searchEntry("الموارد", r.title, r.kindLabel + " · " + r.meta,
        r.desc.replace("{papers}", countLabel(afliPapers.length,
          "ورقة بحثية واحدة", "ورقتين بحثيتين", "أوراق بحثية", "ورقة بحثية"))
          .replace("{waraqa}", countLabel(waraqaPapers.length, "مقالة واحدة", "مقالتين", "مقالات", "مقالة")).replace("{waraqa8}", countLabel(waraqa8Papers.length, "ورقة بحث واحدة", "ورقتي بحث", "أوراق بحث", "ورقة بحث")),
        r.id ? "resources.html#" + r.id : "resources.html?q=" + r.title);
    }).concat(afliPapers.map(function(paper){
      return searchEntry("الموارد", paper.title,
        "ورقة بحثية · " + paper.authors + " · مؤتمر اعلم 37",
        paper.title + " " + paper.authors + " ورقة بحثية مؤتمر اعلم 37 قراءة تنزيل",
        "resources.html#paper-" + String(paper.n).padStart(2, "0"));
    })).concat(waraqaPapers.map(function(paper){
      return searchEntry("الموارد", paper.title,
        "مقالة علمية · " + paper.authors + " · الوراقة · مؤتمر اعلم 34",
        paper.title + " " + paper.authors + " مقالة علمية الوراقة مؤتمر اعلم 34 قراءة تنزيل",
        "resources.html#waraqa-article-" + String(paper.n).padStart(2, "0"));
    })).concat(waraqa8Papers.map(function(paper){
      return searchEntry("الموارد", paper.title,
        "ورقة بحث · " + paper.authors + " · مجلة الوراقة · العدد الثامن",
        paper.title + " " + paper.authors + " ورقة بحث مجلة الوراقة العدد الثامن قراءة تنزيل",
        "resources.html#waraqa8-paper-" + String(paper.n).padStart(2, "0"));
    })).concat(SEARCH_INDEX.filter(function(it){ return it.s !== "الموارد"; }));
  SEARCH_INDEX.forEach(function(it){ if(!it._t){ it._t = normAr(it.t); it._x = normAr(it.t+" "+it.m+" "+it.x+" "+it.s); } });
  /* ---------- auto feed: homepage latest + search, from the cards themselves ----------
     Single source of truth = the article.story cards in news.html and events.html.
     Adding a card there (with data-date="YYYY-MM-DD") automatically updates:
       1) the homepage "آخر الأخبار والفعاليات" list (latest 5, mixed, newest first)
       2) the news/events entries of the global search index
     No separate manual edit of index.html or of the embedded index is needed.
     The embedded SEARCH_INDEX above is only a fallback until the fetch lands. */
  var AR_MONTHS = {"يناير":1,"فبراير":2,"مارس":3,"أبريل":4,"مايو":5,"يونيو":6,"يوليو":7,"أغسطس":8,"سبتمبر":9,"أكتوبر":10,"نوفمبر":11,"ديسمبر":12};
  function cardIsoDate(el, dateText){
    var iso = el.getAttribute("data-date");
    if(iso && /^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
    var y = (dateText.match(/20\d\d/) || ["1970"])[0];
    var hits = [], re = /(\d{1,2})?\s*[–-]?\s*(\d{1,2})?\s*(يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)/g, m;
    while((m = re.exec(dateText)) !== null){
      hits.push([AR_MONTHS[m[3]], parseInt(m[2] || m[1] || "15", 10)]);
    }
    if(!hits.length) return y + "-01-01";
    var last = hits[hits.length - 1]; /* ranges sort by their end date */
    return y + "-" + ("0" + last[0]).slice(-2) + "-" + ("0" + last[1]).slice(-2);
  }
  function parseCards(htmlText, section, page){
    var doc = new DOMParser().parseFromString(htmlText, "text/html");
    return $$("article.story[id]", doc).map(function(el, i){
      var titleEl = el.querySelector("h3"), dateEl = el.querySelector(".date"),
          typeEl = el.querySelector(".ev-type"), imgEl = el.querySelector(".ph img"),
          bodyEl = el.querySelector(".body");
      var dateText = dateEl ? dateEl.textContent.trim() : "";
      var type = typeEl ? typeEl.textContent.trim() : "";
      return {
        section: section, page: page, id: el.id, order: i,
        title: titleEl ? titleEl.textContent.trim() : "",
        dateText: dateText, type: type,
        upcoming: el.classList.contains("upcoming") || type === "فعالية قادمة",
        img: imgEl ? imgEl.getAttribute("src") : "",
        text: bodyEl ? bodyEl.textContent.replace(/\s+/g, " ").trim() : "",
        iso: cardIsoDate(el, dateText)
      };
    }).filter(function(c){ return c.title; });
  }
  function renderLatest(cards){
    var list = $(".mix-list");
    if(!list) return;
    var seen = {};
    var top = cards.slice().sort(function(a, b){
      if(a.iso !== b.iso) return a.iso < b.iso ? 1 : -1;
      if(a.title === b.title && a.section !== b.section) return a.section === "أخبار الجمعية" ? -1 : 1;
      return a.order - b.order;
    }).filter(function(c){
      var key = c.iso + "|" + c.title;
      if(seen[key]) return false;
      seen[key] = true; return true;
    }).slice(0, 5);
    list.innerHTML = top.map(function(c){
      var badge = c.upcoming ? "mix-badge-upcoming"
        : c.type === "تهنئة" ? "mix-badge-greet"
        : c.section === "أخبار الجمعية" ? "mix-badge-news" : "mix-badge-event";
      var thumb = c.img
        ? '<img class="mix-thumb" src="' + escHtml(c.img) + '" alt="" loading="lazy" width="76" height="76" />'
        : '<span class="mix-thumb mix-thumb-empty" aria-hidden="true"></span>';
      return '<li class="mix-row reveal in"><a class="mix-link" href="' + c.page + "#" + c.id + '" aria-label="' + escHtml(c.title) + '">'
        + thumb
        + '<span class="mix-text"><span class="mix-meta"><span class="date">' + escHtml(c.dateText) + '</span>'
        + (c.type ? '<span class="ev-type ' + badge + '">' + escHtml(c.type) + '</span>' : '')
        + '</span><span class="mix-title">' + escHtml(c.title) + '</span></span>'
        + '<span class="mix-arrow" aria-hidden="true">←</span></a></li>';
    }).join("");
  }
  function parseRecordings(htmlText){
    var doc = new DOMParser().parseFromString(htmlText, "text/html");
    return $$(".rec[data-video]", doc).map(function(el){
      var title = el.getAttribute("data-title") || "";
      var month = el.getAttribute("data-month") || "";
      var presenter = el.getAttribute("data-presenter") || "";
      return searchEntry("مكتبة التسجيلات", title,
        month + (presenter ? " · " + presenter : ""),
        title + " " + presenter + " تسجيل ويبينار ورشة",
        "recordings.html#video=" + el.getAttribute("data-video"));
    }).filter(function(it){ return it.t; });
  }
  function refreshSearchFromCards(cards){
    var fresh = cards.map(function(c){
      var it = { s: c.section, t: c.title,
                 m: c.dateText + (c.type ? " · " + c.type : ""),
                 x: c.text, u: c.page + "#" + c.id };
      it._t = normAr(it.t); it._x = normAr(it.t + " " + it.m + " " + it.x + " " + it.s);
      return it;
    });
    SEARCH_INDEX = fresh.concat(SEARCH_INDEX.filter(function(it){
      return it.s !== "أخبار الجمعية" && it.s !== "الفعاليات والورش";
    }));
    /* if the visitor already typed a query, re-run it against the fresh index */
    $$("#searchInput, #globalSearchInput").forEach(function(inp){
      if(inp.value.trim().length >= 2) inp.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  if(window.fetch && window.DOMParser){
    Promise.all([
      fetch("events.html", { cache: "no-cache" }).then(function(r){ return r.ok ? r.text() : ""; }).catch(function(){ return ""; }),
      fetch("news.html", { cache: "no-cache" }).then(function(r){ return r.ok ? r.text() : ""; }).catch(function(){ return ""; }),
      fetch("recordings.html", { cache: "no-cache" }).then(function(r){ return r.ok ? r.text() : ""; }).catch(function(){ return ""; })
    ]).then(function(pages){
      var cards = parseCards(pages[0], "الفعاليات والورش", "events.html")
        .concat(parseCards(pages[1], "أخبار الجمعية", "news.html"));
      if(cards.length){ renderLatest(cards); refreshSearchFromCards(cards); }
      var recs = parseRecordings(pages[2]);
      if(recs.length){
        SEARCH_INDEX = recs.concat(SEARCH_INDEX.filter(function(it){
          return it.s !== "مكتبة التسجيلات";
        }));
        rerunTypedSearch();
      }
    }).catch(function(){ /* keep the embedded fallback */ });
  }
  function runSearch(q){
    var tokens = normAr(q).split(" ").filter(function(w){ return w.length>1; });
    if(!tokens.length) return [];
    var hits = [];
    SEARCH_INDEX.forEach(function(it){
      var score = 0, ok = true;
      tokens.forEach(function(w){
        if(it._t.indexOf(w) !== -1) score += 3;
        else if(it._x.indexOf(w) !== -1) score += 1;
        else ok = false;
      });
      if(ok) hits.push({it:it, score:score});
    });
    hits.sort(function(a,b){ return b.score - a.score; });
    return hits;
  }
  function escHtml(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function resultsHtml(q){
    var hits = runSearch(q);
    if(!hits.length) return '<div class="none">لا توجد نتائج عن «'+escHtml(q)+'» في الموقع. جرّب كلمة أخرى.</div>';
    var html = '<div class="sr-count">'+hits.length+' نتيجة في كل الموقع</div>';
    SECTION_ORDER.forEach(function(sec){
      var allInGroup = hits.filter(function(h){ return h.it.s === sec; });
      var group = allInGroup.slice(0,5);
      if(!group.length) return;
      html += '<div class="sr-group"><div class="sr-head">'+sec+' ('+allInGroup.length+')</div>' + group.map(function(h){
        return '<a class="sr-item" href="'+escHtml(h.it.u)+'"><span class="sr-title">'+escHtml(h.it.t)+'</span>'
          + (h.it.m ? '<span class="sr-meta">'+escHtml(h.it.m)+'</span>' : '') + '</a>';
      }).join("") + '</div>';
    });
    return html;
  }
  function attachSearch(input, box){
    if(!input || !box) return;
    input.addEventListener("input", function(){
      var q = input.value.trim();
      if(normAr(q).length < 2){ box.classList.remove("show"); input.setAttribute("aria-expanded","false"); return; }
      box.innerHTML = resultsHtml(q);
      box.classList.add("show");
      input.setAttribute("aria-expanded","true");
    });
  }
  /* homepage hero search uses the same engine */
  attachSearch($("#searchInput"), $("#suggest"));
  document.addEventListener("click", function(e){
    if(!e.target.closest(".searchbox")){ var sg=$("#suggest"); if(sg) sg.classList.remove("show"); }
  });
  var siteSearch=$("#siteSearch"); if(siteSearch) siteSearch.addEventListener("submit", function(e){
    e.preventDefault();
    var q = $("#searchInput").value.trim();
    var hits = runSearch(q);
    if(hits.length) window.location.href = hits[0].it.u;
  });

  /* header search button + overlay panel (present on every page) */
  var headerIn = $(".header-in");
  if(headerIn){
    var searchBtn = document.createElement("button");
    searchBtn.className = "search-btn"; searchBtn.type = "button";
    searchBtn.setAttribute("aria-label","ابحث في كل الموقع");
    searchBtn.setAttribute("aria-expanded","false");
    searchBtn.innerHTML = '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span class="search-btn-label">بحث</span>';
    headerIn.insertBefore(searchBtn, $(".btn-join", headerIn));

    var overlay = document.createElement("div");
    overlay.className = "search-overlay"; overlay.id = "searchOverlay"; overlay.hidden = true;
    overlay.innerHTML = '<div class="wrap search-panel" role="search">'
      + '<form id="globalSearchForm" autocomplete="off">'
      + '<span class="sicon" aria-hidden="true"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>'
      + '<label class="sr-only" for="globalSearchInput" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">ابحث في كل موقع الجمعية</label>'
      + '<input id="globalSearchInput" type="search" placeholder="ابحث في كل الموقع: خبر، فعالية، تسجيل، مورد…" aria-expanded="false" aria-controls="globalSuggest" />'
      + '<button type="button" class="search-close" id="searchClose" aria-label="إغلاق البحث">✕</button>'
      + '</form>'
      + '<div class="suggest global-suggest" id="globalSuggest" role="listbox" aria-label="نتائج البحث في كل الموقع"></div>'
      + '</div>';
    var headerEl = $("header.site");
    headerEl.parentNode.insertBefore(overlay, headerEl.nextSibling);

    var gInput = $("#globalSearchInput"), gBox = $("#globalSuggest");
    attachSearch(gInput, gBox);
    function openSearch(){
      overlay.hidden = false; searchBtn.setAttribute("aria-expanded","true");
      gInput.focus();
    }
    function closeSearch(){
      overlay.hidden = true; searchBtn.setAttribute("aria-expanded","false");
      gBox.classList.remove("show");
    }
    searchBtn.addEventListener("click", function(){ overlay.hidden ? openSearch() : closeSearch(); });
    $("#searchClose").addEventListener("click", closeSearch);
    document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !overlay.hidden) closeSearch(); });
    $("#globalSearchForm").addEventListener("submit", function(e){
      e.preventDefault();
      var hits = runSearch(gInput.value.trim());
      if(hits.length) window.location.href = hits[0].it.u;
    });
  }

  /* arriving from a search result: open details / highlight the item */
  (function(){
    var hash = window.location.hash;
    if(!hash || hash.indexOf("#video=") === 0) return;
    var el = null;
    try { el = document.querySelector(hash); } catch(e) {}
    if(!el) return;
    var det = el.querySelector("details");
    if(det) det.open = true;
    el.classList.add("search-hit");
    setTimeout(function(){
      el.scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"start"});
    }, 60);
  })();


  /* ---------- recordings player ---------- */
  var player = $("#player"), facade = $("#playerFacade");
  var currentVideo = "WEt3X0UcK5U";
  function loadVideo(id, autoplay){
    player.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0' + (autoplay ? '&autoplay=1' : '') + '" title="تسجيل الويبينار" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  }
  if(facade) facade.addEventListener("click", function(){ loadVideo(currentVideo, true); });
  $$(".rec").forEach(function(card){
    card.addEventListener("click", function(){
      $$(".rec").forEach(function(c){ c.classList.remove("active"); });
      card.classList.add("active");
      currentVideo = card.getAttribute("data-video");
      $("#playerMonth").textContent = card.getAttribute("data-month");
      $("#playerTitle").textContent = card.getAttribute("data-title");
      var presenter = card.getAttribute("data-presenter");
      $("#playerPresenter").textContent = presenter ? (presenter.indexOf("مقابلة") === 0 ? presenter : "تقديم: " + presenter) : "";
      loadVideo(currentVideo, true);
      player.scrollIntoView({behavior: reduced ? "auto" : "smooth", block: "center"});
    });
  });

  /* arriving from search: play the requested recording inside the site */
  (function(){
    var m = window.location.hash.match(/^#video=([A-Za-z0-9_-]+)$/);
    if(!m) return;
    var card = document.querySelector('.rec[data-video="'+m[1]+'"]');
    if(card) setTimeout(function(){ card.click(); }, 80);
  })();

  /* ---------- membership ---------- */
  var memberTypes = {
    worker: {
      label:"العضو العامل",
      who:"للمختصين والعاملين في مجالات المكتبات والمعلومات والتوثيق والأرشيف.",
      benefits:["حضور مجاني للمحاضرات الشهرية والورش التدريبية","شهادات حضور معتمدة لجميع الفعاليات","الوصول إلى مكتبة الموارد الرقمية الخاصة بالأعضاء","المشاركة في اللجان المتخصصة كالتدريب والتطوير والشؤون الثقافية والعلاقات العامة","بطاقة عضوية رقمية ونشرة مهنية شهرية"]
    },
    honorary: {
      label:"العضو الشرفي",
      who:"لمن قدّموا إسهامات بارزة في خدمة المكتبات والمعلومات والأرشيف.",
      benefits:["حضور مجاني للمحاضرات والورش والمؤتمرات","شهادات حضور معتمدة لجميع الفعاليات","الوصول إلى مكتبة الموارد الرقمية الخاصة بالأعضاء","دعوات خاصة لمبادرات الجمعية ولقاءاتها العلمية","بطاقة عضوية رقمية ونشرة مهنية شهرية"]
    },
    affiliate: {
      label:"العضو المنتسب",
      who:"للمهتمين بالمكتبات والمعلومات والتوثيق والأرشيف من مختلف القطاعات.",
      benefits:["حضور مجاني للمحاضرات والورش التدريبية","شهادات حضور معتمدة لجميع الفعاليات","الوصول إلى الموارد التعليمية وتسجيلات المحاضرات","المشاركة في المبادرات القرائية وورش العمل مثل «البحرين تقرأ»","بطاقة عضوية رقمية ونشرة مهنية شهرية"]
    }
  };
  var currentType = "worker";
  var tickSvg = '<span class="tick" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5 10-11"/></svg></span>';

  function renderMember(type){
    currentType = type;
    if(!$("#priceWho") || !$("#benefitList")) return;
    var d = memberTypes[type];
    $("#priceWho").textContent = d.who;
    $("#benefitList").innerHTML = d.benefits.map(function(b){ return "<li>"+tickSvg+"<span>"+b+"</span></li>"; }).join("");
    $$(".type-tab").forEach(function(t){ t.setAttribute("aria-selected", t.getAttribute("data-type") === type ? "true" : "false"); });
  }
  $$(".type-tab").forEach(function(t){
    t.addEventListener("click", function(){ renderMember(t.getAttribute("data-type")); });
  });
  renderMember("worker");

  /* ---------- modal (join / register) ---------- */
  var modal = $("#modal"), modalMode = "join";
  var inType = $("#inType");

  function openModal(mode){
    modalMode = mode;
    $("#modalFormWrap").hidden = false;
    $("#modalSuccess").hidden = true;
    if(mode === "join"){
      $("#modalTitle").textContent = "طلب عضوية مجانية";
      $("#modalSub").textContent = "العضوية مجانية بالكامل وبدون أي رسوم. املأ بياناتك وسيتواصل معك فريق الجمعية لاستكمال إجراءات العضوية.";
      $("#inTypeLabel").textContent = "فئة العضوية";
      inType.innerHTML = Object.keys(memberTypes).map(function(k){
        return '<option value="'+k+'"'+(k===currentType?' selected':'')+'>'+memberTypes[k].label+" — مجانية";
      }).join("");
      $("#modalSubmit").textContent = "إرسال طلب العضوية المجانية";
    } else {
      $("#modalTitle").textContent = "التسجيل في ملتقى المكتبات الذكية";
      $("#modalSub").textContent = "الأربعاء 20 يناير 2027، مركز عيسى الثقافي بالمنامة مع بث مباشر. التسجيل مجاني.";
      $("#inTypeLabel").textContent = "طريقة الحضور";
      inType.innerHTML = '<option value="onsite">حضوري — مركز عيسى الثقافي</option><option value="online">عن بُعد — بث مباشر</option>';
      $("#modalSubmit").textContent = "تأكيد التسجيل";
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    setTimeout(function(){ $("#inName").focus(); }, 60);
  }
  function closeModal(){
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
  }
  $$("[data-join]").forEach(function(b){ b.addEventListener("click", function(){ closeDrawer(); openModal("join"); }); });
  $$("[data-register]").forEach(function(b){ b.addEventListener("click", function(){ openModal("event"); }); });
  $("#modalClose").addEventListener("click", closeModal);
  $("#successClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function(e){ if(e.target === modal) closeModal(); });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){ closeModal(); closeDrawer(); var sg=$("#suggest"); if(sg) sg.classList.remove("show"); }
  });

  $("#modalForm").addEventListener("submit", function(e){
    e.preventDefault();
    var name = $("#inName").value.trim();
    var email = $("#inEmail").value.trim();
    var nameOk = name.length >= 3;
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    $("#fName").classList.toggle("invalid", !nameOk);
    $("#fEmail").classList.toggle("invalid", !emailOk);
    if(!nameOk){ $("#inName").focus(); return; }
    if(!emailOk){ $("#inEmail").focus(); return; }
    var code = (modalMode === "join" ? "BLIA-M-" : "BLIA-E-") + Math.floor(1000 + Math.random()*9000);
    $("#successTitle").textContent = modalMode === "join" ? "أهلًا بك في الجمعية، " + name.split(" ")[0] : "تم تسجيل مقعدك، " + name.split(" ")[0];
    $("#successText").textContent = modalMode === "join"
      ? "استلمنا طلب " + memberTypes[inType.value].label + " المجانية، وسيصلك تأكيد على بريدك الإلكتروني في النسخة النهائية. رقم طلبك:"
      : "نراك في ملتقى المكتبات الذكية يوم 20 يناير 2027. رقم تسجيلك:";
    $("#successCode").textContent = code;
    $("#modalFormWrap").hidden = true;
    $("#modalSuccess").hidden = false;
    $("#successClose").focus();
  });
  ["inName","inEmail"].forEach(function(id){
    $("#"+id).addEventListener("input", function(){
      this.closest(".field").classList.remove("invalid");
    });
  });

  /* ---------- newsletter ---------- */
  var newsletter=$("#newsletter"); if(newsletter) newsletter.addEventListener("submit", function(e){
    e.preventDefault();
    var email = $("#nlEmail").value.trim();
    var msg = $("#nlMsg");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){
      msg.textContent = "فضلًا أدخل بريدًا إلكترونيًا صحيحًا للاشتراك.";
      $("#nlEmail").focus();
      return;
    }
    msg.textContent = "شكرًا لاهتمامك! في النسخة النهائية سيصلك تأكيد الاشتراك على بريدك — هذا نموذج أولي ولا تُحفظ البيانات.";
    $("#nlEmail").value = "";
  });

  /* ---------- countdown ---------- */
  var target = new Date("2027-01-20T09:00:00+03:00").getTime();
  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function tickCd(){
    if(!$("#cdD")) return;
    var diff = Math.max(0, target - Date.now());
    var d = Math.floor(diff / 86400000);
    var h = Math.floor(diff % 86400000 / 3600000);
    var m = Math.floor(diff % 3600000 / 60000);
    var s = Math.floor(diff % 60000 / 1000);
    $("#cdD").textContent = d;
    $("#cdH").textContent = pad(h);
    $("#cdM").textContent = pad(m);
    $("#cdS").textContent = pad(s);
  }
  if($("#cdD")){ tickCd(); setInterval(tickCd, 1000); }

  /* ---------- reveal + counters ---------- */
  function animateCount(el){
    var end = +el.getAttribute("data-count");
    if(reduced){ el.textContent = end; return; }
    var start = null, dur = 1500;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          en.target.classList.add("in");
          $$("[data-count]", en.target).forEach(animateCount);
          io.unobserve(en.target);
        }
      });
    }, {threshold:.14});
    $$(".reveal").forEach(function(el){ io.observe(el); });
  } else {
    $$(".reveal").forEach(function(el){ el.classList.add("in"); });
    $$("[data-count]").forEach(animateCount);
  }

  /* ---------- active nav by page ---------- */
  var page = (window.location.pathname.split("/").pop() || "index.html");
  if(page === "") page = "index.html";
  $$("nav.main a").forEach(function(a){
    var href = a.getAttribute("href");
    var on = href === page;
    a.classList.toggle("active", on);
    if(on) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
  /* keep the current section visible in the scrollable top bar on narrow screens */
  var navUl = $("nav.main ul"), navActive = $("nav.main a.active");
  if(navUl && navActive && navUl.scrollWidth > navUl.clientWidth){
    navUl.scrollLeft = navActive.offsetLeft - (navUl.clientWidth - navActive.offsetWidth) / 2;
  }

  /* ---------- coverage photo lightbox (fills screen, no white void) ---------- */
  var galleryLinks = $$(".ev-gallery a, .story .ph > a");
  if(galleryLinks.length){
    var lb = document.createElement("div");
    lb.className = "ev-lightbox";
    lb.setAttribute("role","dialog");
    lb.setAttribute("aria-modal","true");
    lb.setAttribute("aria-label","عرض صورة التغطية");
    lb.innerHTML = '<button type="button" class="lb-close" aria-label="إغلاق">×</button>' +
      '<button type="button" class="lb-prev" aria-label="الصورة السابقة">›</button>' +
      '<img alt="" />' +
      '<button type="button" class="lb-next" aria-label="الصورة التالية">‹</button>' +
      '<div class="lb-count"></div>';
    document.body.appendChild(lb);
    var lbImg = $("img", lb), lbCount = $(".lb-count", lb);
    var lbGroup = [], lbIndex = 0, lbLastFocus = null;
    function lbShow(i){
      lbIndex = (i + lbGroup.length) % lbGroup.length;
      var a = lbGroup[lbIndex], thumb = $("img", a);
      lbImg.src = a.getAttribute("href");
      lbImg.alt = thumb ? thumb.alt : "";
      lbCount.textContent = (lbIndex + 1) + " / " + lbGroup.length;
      $(".lb-prev", lb).style.display = lbGroup.length > 1 ? "" : "none";
      $(".lb-next", lb).style.display = lbGroup.length > 1 ? "" : "none";
    }
    function lbOpen(a){
      var gallery = a.closest(".ev-gallery");
      lbGroup = gallery ? $$("a", gallery) : [a];
      lbLastFocus = document.activeElement;
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      lbShow(lbGroup.indexOf(a));
      $(".lb-close", lb).focus();
    }
    function lbClose(){
      lb.classList.remove("open");
      lbImg.removeAttribute("src");
      document.body.style.overflow = "";
      if(lbLastFocus) lbLastFocus.focus();
    }
    galleryLinks.forEach(function(a){
      a.addEventListener("click", function(e){ e.preventDefault(); lbOpen(a); });
    });
    $(".lb-close", lb).addEventListener("click", lbClose);
    $(".lb-prev", lb).addEventListener("click", function(){ lbShow(lbIndex - 1); });
    $(".lb-next", lb).addEventListener("click", function(){ lbShow(lbIndex + 1); });
    lb.addEventListener("click", function(e){ if(e.target === lb) lbClose(); });
    document.addEventListener("keydown", function(e){
      if(!lb.classList.contains("open")) return;
      if(e.key === "Escape") lbClose();
      else if(e.key === "ArrowLeft") lbShow(lbIndex + 1);
      else if(e.key === "ArrowRight") lbShow(lbIndex - 1);
    });
    var touchX = null;
    lb.addEventListener("touchstart", function(e){ touchX = e.changedTouches[0].clientX; }, {passive:true});
    lb.addEventListener("touchend", function(e){
      if(touchX === null || lbGroup.length < 2) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if(Math.abs(dx) > 48) lbShow(lbIndex + (dx < 0 ? 1 : -1));
      touchX = null;
    }, {passive:true});
  }

})();

/* Board page internal sections */
(function(){
  var tabs=[].slice.call(document.querySelectorAll("[data-board-tab]"));
  if(!tabs.length) return;
  var panels=[].slice.call(document.querySelectorAll("[data-board-panel]"));
  function show(key,focus){
    tabs.forEach(function(t){
      var on=t.getAttribute("data-board-tab")===key;
      t.classList.toggle("active",on);
      t.setAttribute("aria-selected",on?"true":"false");
      if(on&&focus) t.focus();
      if(on&&window.innerWidth<=900&&t.scrollIntoView) t.scrollIntoView({block:"nearest",inline:"center"});
    });
    panels.forEach(function(p){
      var on=p.getAttribute("data-board-panel")===key;
      p.classList.toggle("active",on);
      if(on){p.removeAttribute("hidden");}else{p.setAttribute("hidden","");}
    });
    if(history.replaceState) history.replaceState(null,"","#"+key);
  }
  tabs.forEach(function(t){
    t.addEventListener("click",function(){show(t.getAttribute("data-board-tab"),false);});
  });
  var start=(location.hash||"").replace("#","");
  if(tabs.some(function(t){return t.getAttribute("data-board-tab")===start;})) show(start,false);
})();
