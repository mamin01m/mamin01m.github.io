(function(){
  const STORE_KEY = 'aq_db_overrides';
  const INLINE = window.AQ_DATA || [];
  const $ = sel => document.querySelector(sel);

  function loadOverrides(){
    try{ return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); }catch(_){ return {}; }
  }
  function saveOverrides(map){ localStorage.setItem(STORE_KEY, JSON.stringify(map)); }

  async function loadData(){
    if (INLINE && INLINE.length) {
      const overrides = loadOverrides();
      return INLINE.map(item => {
        const key = item['رابط الملف'];
        return overrides[key] ? Object.assign({}, item, overrides[key]) : item;
      });
    }
    const res = await fetch('assets/data/content.json');
    const base = await res.json();
    const overrides = loadOverrides();
    return base.map(item => {
      const key = item['رابط الملف'];
      return overrides[key] ? Object.assign({}, item, overrides[key]) : item;
    });
  }

  function unique(list, key){
    const s = new Set(list.map(x => x[key]));
    return Array.from(s).filter(v => v !== undefined && v !== null && v !== '');
  }
  function fillSelect(sel, options){ sel.innerHTML = '<option value="">—</option>' + options.map(o=>`<option>${o}</option>`).join(''); }
  function applyFilters(list){
    const keys = ['المرحلة الدراسية','الفصل الدراسي','البرمجية التعليمية','عنوان الدرس','المهارة العملية'];
    return list.filter(item => keys.every(k => {
      const val = document.getElementById('f_'+k).value;
      return !val || item[k] === val;
    }));
  }
  function updateMeta(info){
    const meta = $('.viewer .meta');
    meta.textContent = info ? `${info['المرحلة الدراسية']} • ${info['الفصل الدراسي']} • ${info['البرمجية التعليمية']} • ${info['عنوان الدرس']}` : '';
  }
  function setIframe(url){ document.getElementById('contentFrame').src = url; }
  function toggleExpand(){
    const v = $('.viewer'); v.classList.toggle('expanded');
    const btn = document.getElementById('btnExpand');
    btn.setAttribute('data-i18n', v.classList.contains('expanded') ? 'btnCollapse' : 'btnExpand');
    if(window.AQ_LANG){ window.AQ_LANG.setLang(localStorage.getItem('aq_lang') || 'ar'); }
  }
  function renderStars(rating){
    const cont = document.getElementById('stars'); cont.innerHTML = '';
    const full = Math.round(rating);
    for(let i=1;i<=5;i++){
      const span = document.createElement('span');
      span.className = 'star' + (i<=full ? ' active' : '');
      span.innerHTML = '★'; span.dataset.value = i; cont.appendChild(span);
    }
  }
  function attachRatingHandlers(currentItem){
    document.getElementById('stars').onclick = (e)=>{
      const s = e.target.closest('.star'); if(!s) return; const val = parseInt(s.dataset.value,10);
      const key = currentItem['رابط الملف']; const overrides = loadOverrides();
      const record = Object.assign({}, currentItem, overrides[key]||{});
      const visitsNew = (record['عدد الزيارات']||0) + 1; const oldRating = record['التقييم العام']||0;
      const newRating = ((oldRating * (visitsNew - 1)) + val) / visitsNew;
      record['عدد الزيارات'] = visitsNew; record['التقييم العام'] = newRating;
      overrides[key] = { 'عدد الزيارات': visitsNew, 'التقييم العام': newRating }; saveOverrides(overrides);
      document.getElementById('ratingSummary').textContent = `${newRating.toFixed(2)} / 5`;
      renderStars(newRating);
    };
  }
  async function init(){
    if(window.AQ_LANG){ window.AQ_LANG.initLang(); }
    const data = await loadData();
    const fields = ['المرحلة الدراسية','الفصل الدراسي','البرمجية التعليمية','عنوان الدرس','المهارة العملية'];
    fields.forEach(k => fillSelect(document.getElementById('f_'+k), unique(data, k)));
    document.getElementById('btnSearch').addEventListener('click', ()=>{
      const results = applyFilters(data); document.getElementById('foundCount').textContent = `${results.length}`;
      const chosen = results[0]; if(!chosen){ setIframe('about:blank'); updateMeta(null); return; }
      const key = chosen['رابط الملف']; const overrides = loadOverrides();
      const record = Object.assign({}, chosen, overrides[key]||{}); record['عدد الزيارات'] = (record['عدد الزيارات']||0) + 1;
      overrides[key] = { 'عدد الزيارات': record['عدد الزيارات'], 'التقييم العام': record['التقييم العام'] }; saveOverrides(overrides);
      setIframe(chosen['رابط الملف']); updateMeta(chosen); renderStars(record['التقييم العام']||0);
      document.getElementById('ratingSummary').textContent = `${(record['التقييم العام']||0).toFixed(2)} / 5`;
      attachRatingHandlers(chosen);
    });
    document.getElementById('btnExpand').addEventListener('click', toggleExpand);
  }
  document.addEventListener('DOMContentLoaded', init);
})();
