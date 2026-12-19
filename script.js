
(function(){
  "use strict";
  var $ = function(s, c){ return (c||document).querySelector(s); };
  var $$ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- drawer ---------- */
  var drawer = $("#drawer"), burger = $("#burger");
  function openDrawer(){ drawer.classList.add("open"); drawer.setAttribute("aria-hidden","false"); burger.setAttribute("aria-expanded","true"); document.body.style.overflow="hidden"; $("#drawerClose").focus(); }
  function closeDrawer(){ drawer.classList.remove("open"); drawer.setAttribute("aria-hidden","true"); burger.setAttribute("aria-expanded","false"); document.body.style.overflow=""; }
  burger.addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  drawer.addEventListener("click", function(e){ if(e.target === drawer) closeDrawer(); });
  $$("#drawer a").forEach(function(a){ a.addEventListener("click", closeDrawer); });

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
    {kind:"tool", kindLabel:"أداة عملية", title:"حاسبة كتر المؤلف", desc:"احسب رقم كتر للمؤلفين العرب وفق جدول جامعة بيروت الأمريكية، مع خطوات الحساب ونسخ فوري للنتيجة.", meta:"أداة تفاعلية", url:"https://mansi83bh-bit.github.io/cutter-author/", cta:"افتح الحاسبة"},
    {kind:"guide", kindLabel:"دليل إرشادي", title:"دليل الفهرسة الوصفية وفق RDA بالعربية", desc:"شرح مبسط ومحدث لقواعد الفهرسة الوصفية مع أمثلة عربية تطبيقية على الكتب والدوريات والموارد الرقمية.", meta:"PDF · 48 صفحة", cta:"اطّلع على الدليل"},
    {kind:"video", kindLabel:"محاضرة مسجلة", title:"الذكاء الاصطناعي في خدمات المراجع والبحث", desc:"تسجيل محاضرة الجمعية حول توظيف أدوات الذكاء الاصطناعي في الرد على استفسارات المستفيدين بضوابط مهنية.", meta:"فيديو · 55 دقيقة", cta:"شاهد المحاضرة"},
    {kind:"study", kindLabel:"دراسة", title:"واقع المكتبات المدرسية في البحرين وآفاق تطويرها", desc:"دراسة ميدانية ترصد البنية والخدمات وكفاءات أخصائيي مصادر التعلم، وتقدم توصيات عملية قابلة للتنفيذ.", meta:"بحث محكّم · 2026", cta:"اقرأ الدراسة"},
    {kind:"guide", kindLabel:"دليل إرشادي", title:"دليل إنشاء المستودعات الرقمية المؤسسية", desc:"خطوات عملية لبناء مستودع رقمي: اختيار المنصة، سياسات الإيداع، حقوق الملكية، والحفظ طويل الأمد.", meta:"PDF · 36 صفحة", cta:"اطّلع على الدليل"},
    {kind:"tool", kindLabel:"أداة عملية", title:"تنزيل شهادات حضور المحاضرات والورش", desc:"اكتب اسمك كما تريده أن يظهر على الشهادة، ونزّلها مباشرة بصيغة صورة أو PDF من هاتفك أو حاسوبك.", meta:"أداة تفاعلية", url:"https://mansi83bh-bit.github.io/certificate-download/", cta:"نزّل شهادتك"},
    {kind:"study", kindLabel:"دراسة", title:"الوعي المعلوماتي لدى طلبة المدارس الثانوية", desc:"قياس مهارات البحث والتقييم النقدي للمصادر لدى الطلبة، ودور أخصائي مصادر التعلم في تنميتها.", meta:"بحث محكّم · 2025", cta:"اقرأ الدراسة"},
    {kind:"video", kindLabel:"محاضرة مسجلة", title:"حفظ التراث الوثائقي ورقمنة المجموعات النادرة", desc:"محاضرة متخصصة في معايير الرقمنة والميتاداتا وخطط الحفظ الرقمي للمخطوطات والوثائق التاريخية.", meta:"فيديو · 47 دقيقة", cta:"شاهد المحاضرة"},
    {kind:"guide", kindLabel:"دليل إرشادي", title:"دليل تسويق خدمات المكتبات عبر وسائل التواصل", desc:"أفكار وخطط محتوى عملية لرفع حضور مكتبتك رقميًا والوصول إلى المستفيدين بفاعلية.", meta:"PDF · 28 صفحة", cta:"اطّلع على الدليل"}
  ];

  var resGrid = $("#resGrid"), resEmpty = $("#resEmpty"), resCount = $("#resCount");
  var activeFilter = "all", searchTerm = new URLSearchParams(window.location.search).get("q") || "";

  function renderResources(){
    if(!resGrid) return;
    var shown = 0;
    resGrid.innerHTML = resources.map(function(r, i){
      var matchKind = activeFilter === "all" || r.kind === activeFilter;
      var matchText = !searchTerm || (r.title + " " + r.desc + " " + r.kindLabel).indexOf(searchTerm) !== -1;
      var visible = matchKind && matchText;
      if(visible) shown++;
      var action = r.url
        ? '<a class="go" href="'+r.url+'" target="_blank" rel="noopener">'+r.cta+' <span aria-hidden="true">←</span></a>'
        : '<button class="go" type="button" data-res="'+i+'">'+r.cta+' <span aria-hidden="true">←</span></button>';
      return '<article class="res'+(visible ? "" : " hide")+'">'
        + '<div class="top"><span class="kind kind-'+r.kind+'">'+r.kindLabel+'</span><span class="meta">'+r.meta+'</span></div>'
        + '<h3>'+r.title+'</h3><p>'+r.desc+'</p>' + action + '</article>';
    }).join("");
    resEmpty.classList.toggle("show", shown === 0);
    resCount.textContent = shown ? ("يُعرض الآن " + shown + " من " + resources.length + " موارد") : "";
    $$("[data-res]", resGrid).forEach(function(b){
      b.addEventListener("click", function(){ showToast("مورد تجريبي في النموذج الأولي — يُفتح فعليًا في النسخة النهائية."); });
    });
  }
  renderResources();

  $$(".fchip").forEach(function(chip){
    chip.addEventListener("click", function(){
      $$(".fchip").forEach(function(c){ c.setAttribute("aria-pressed","false"); });
      chip.setAttribute("aria-pressed","true");
      activeFilter = chip.getAttribute("data-filter");
      renderResources();
    });
  });
  var resReset=$("#resReset"); if(resReset) resReset.addEventListener("click", function(){
    activeFilter = "all"; searchTerm = "";
    $("#searchInput").value = "";
    $$(".fchip").forEach(function(c){ c.setAttribute("aria-pressed", c.getAttribute("data-filter")==="all" ? "true" : "false"); });
    renderResources();
  });

  /* ---------- search with suggestions ---------- */
  var searchIndex = resources.map(function(r){ return {tag:"مورد", title:r.title, target:"resources.html", term:r.title}; })
    .concat([
      {tag:"فعالية", title:"ملتقى المكتبات الذكية: الذكاء الاصطناعي في خدمات المعلومات", target:"events.html", term:""},
      {tag:"تسجيل", title:"تسجيلات الجمعية والمحاضرات والويبينارات", target:"recordings.html", term:""},
      {tag:"عضوية", title:"فئات العضوية المجانية ومزاياها", target:"membership.html", term:""},
      {tag:"خبر", title:"إطلاق خطة الجمعية للتحول الرقمي", target:"news.html", term:""},
      {tag:"خبر", title:"اختتام ورشة الذكاء الاصطناعي في الفهرسة والتصنيف", target:"news.html", term:""},
      {tag:"عن الجمعية", title:"تاريخ الجمعية منذ عام 1994", target:"about.html", term:""}
    ]);
  var input = $("#searchInput"), suggest = $("#suggest");

  function hideSuggest(){ if(!suggest||!input) return; suggest.classList.remove("show"); input.setAttribute("aria-expanded","false"); }
  function goTo(url){ if(url) window.location.href = url; }

  if(input) input.addEventListener("input", function(){
    var q = input.value.trim();
    if(q.length < 2){ hideSuggest(); return; }
    var hits = searchIndex.filter(function(item){ return item.title.indexOf(q) !== -1; }).slice(0,6);
    suggest.innerHTML = hits.length
      ? hits.map(function(h, i){ return '<button type="button" role="option" data-hit="'+i+'"><span class="tag">'+h.tag+'</span><span>'+h.title+'</span></button>'; }).join("")
      : '<div class="none">لا توجد نتائج مطابقة في النموذج الأولي.</div>';
    suggest.classList.add("show");
    input.setAttribute("aria-expanded","true");
    $$("[data-hit]", suggest).forEach(function(btn){
      btn.addEventListener("click", function(){
        var h = hits[+btn.getAttribute("data-hit")];
        hideSuggest();
        goTo(h.term ? h.target + "?q=" + encodeURIComponent(h.term) : h.target);
      });
    });
  });
  document.addEventListener("click", function(e){ if(!e.target.closest(".searchbox")) hideSuggest(); });

  var siteSearch=$("#siteSearch"); if(siteSearch) siteSearch.addEventListener("submit", function(e){
    e.preventDefault();
    hideSuggest();
    var q = input.value.trim();
    goTo("resources.html" + (q ? "?q=" + encodeURIComponent(q) : ""));
  });


  /* ---------- recordings player ---------- */
  var player = $("#player"), facade = $("#playerFacade");
  var currentVideo = "CNcFsKZwpvA";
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
      $("#playerPresenter").textContent = presenter ? (presenter.indexOf("مقابلة") === 0 ? presenter : "تقديم: " + presenter) : "من قناة الجمعية على يوتيوب";
      loadVideo(currentVideo, true);
      player.scrollIntoView({behavior: reduced ? "auto" : "smooth", block: "center"});
    });
  });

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
    if(e.key === "Escape"){ closeModal(); closeDrawer(); hideSuggest(); }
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
  $$("nav.main a, #drawer a.navlink").forEach(function(a){
    var href = a.getAttribute("href");
    var on = href === page;
    a.classList.toggle("active", on);
    if(on) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });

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
