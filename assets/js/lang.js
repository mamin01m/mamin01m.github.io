(function(){
  const I18N = {
    siteTitle: {ar: 'AQCESS', en: 'AQCESS'},
    siteTag: {ar: 'المحاكي المساعد للبرمجيات التعليمية في المناهج القطرية', en: 'Assistive Simulator for Educational Software in Qatar Curricula'},
    navHome: {ar: 'الرئيسية', en: 'Home'},
    navBrowse: {ar: 'المحتوى', en: 'Browse'},
    navAbout: {ar: 'عن المطور', en: 'About'},
    heroTitle: {ar: 'منصة تعليمية مفتوحة', en: 'An Open Educational Platform'},
    heroLead: {ar: 'تُمكّن طلاب المرحلة الإعدادية في قطر من محاكاة البرمجيات التعليمية والتدرب على مهارات الكتاب المدرسي عبر الهاتف والكمبيوتر.', en: 'Enables preparatory students in Qatar to simulate educational software and practice textbook skills on phones and computers.'},
    heroCTA1: {ar: 'استعراض المحتوى', en: 'Browse Content'},
    heroCTA2: {ar: 'عن المنصة', en: 'About Platform'},
    filtersTitle: {ar: 'تصفية المحتوى', en: 'Filter Content'},
    lblStage: {ar: 'المرحلة الدراسية', en: 'Stage'},
    lblTerm: {ar: 'الفصل الدراسي', en: 'Term'},
    lblSoftware: {ar: 'البرمجية التعليمية', en: 'Software'},
    lblLesson: {ar: 'عنوان الدرس', en: 'Lesson Title'},
    lblSkill: {ar: 'المهارة العملية', en: 'Practical Skill'},
    btnSearch: {ar: 'بحث', en: 'Search'},
    viewerTitle: {ar: 'منطقة العرض', en: 'Viewer'},
    btnExpand: {ar: 'تكبير', en: 'Expand'},
    btnCollapse: {ar: 'تصغير', en: 'Collapse'},
    ratingTitle: {ar: 'التقييم', en: 'Rating'},
    ratingHint: {ar: 'اختر تقييماً من 5 نجوم', en: 'Select a rating out of 5'},
    subscribeTitle: {ar: 'اشترك في القائمة البريدية', en: 'Subscribe to Mailing List'},
    subscribeHint: {ar: 'ادخل بريدك الإلكتروني', en: 'Enter your email'},
    subscribeBtn: {ar: 'اشتراك', en: 'Subscribe'},
    aboutTitle: {ar: 'عن مطوّر الموقع', en: 'About the Developer'},
    aboutLead: {ar: 'منصة AQCESS مبادرة تعليمية مفتوحة المصدر لدعم تعلم مهارات الحوسبة وتكنولوجيا المعلومات.', en: 'AQCESS is an open educational initiative to support learning skills in Computing & ICT.'},
    footerInfo: {ar: 'منصة AQCESS — المحاكي المساعد للبرمجيات التعليمية في المناهج القطرية', en: 'AQCESS — Assistive Simulator for educational software in Qatar curricula'},
    rights: {ar: 'جميع الحقوق محفوظة', en: 'All rights reserved'},
    foundCount: {ar: 'النتائج:', en: 'Results:'},
    showFirst: {ar: 'عرض أول نتيجة', en: 'Showing first result'}
  };

  function setLang(lang){
    localStorage.setItem('aq_lang', lang);
    const body = document.body;
    body.classList.remove('rtl','ltr');
    if(lang==='ar'){ body.classList.add('rtl'); body.setAttribute('dir','rtl'); body.setAttribute('lang','ar'); }
    else { body.classList.add('ltr'); body.setAttribute('dir','ltr'); body.setAttribute('lang','en'); }

    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if(I18N[key]){ el.innerText = I18N[key][lang] || el.innerText; }
    });
    document.querySelectorAll('.lang-switch button').forEach(btn=>{
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }
  function initLang(){
    const saved = localStorage.getItem('aq_lang') || 'ar';
    setLang(saved);
    document.querySelectorAll('.lang-switch button').forEach(btn=>{
      btn.addEventListener('click', ()=> setLang(btn.dataset.lang));
    });
  }
  window.AQ_LANG = { setLang, initLang };
})();
