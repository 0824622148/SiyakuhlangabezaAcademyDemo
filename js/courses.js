// Course catalogue: search, category tabs, sort and pagination (front-end prototype only)
(function () {
  var COURSES = [{"cat":"Cybersecurity","title":"Cybersecurity Basics for Healthcare Professionals","desc":"Protect patient information and your practice from everyday cyber threats.","mins":240,"price":950,"tone":"#174B62","icon":"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z","photo":"Clinician at a secure workstation","img":"images/cyber.jpg","pos":"50% 40%","alt":"Two clinicians reviewing information on a computer screen"},{"cat":"Data Privacy","title":"POPIA and Patient Data Protection","desc":"Handle, store and share patient information lawfully and confidently.","mins":210,"price":890,"tone":"#0E3242","icon":"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4","photo":"Reviewing patient records","img":"images/records.jpg","pos":"45% 50%","alt":"Clinician holding a tablet beside a colleague"},{"cat":"Telehealth","title":"Telehealth and Virtual Consultations","desc":"Run safe, effective video and phone consultations with patients.","mins":300,"price":1250,"tone":"#2C5E6E","icon":"M3 6h12v12H3zM15 10l6-3v10l-6-3","photo":"Doctor on a video consult","img":"images/telehealth.jpg","pos":"45% 60%","alt":"Doctor speaking with a patient on a laptop video call"},{"cat":"AI & Innovation","title":"AI in Clinical Practice: Opportunities and Risks","desc":"Understand where AI tools help, where they fail and how to use them safely.","mins":300,"price":1450,"tone":"#5B4A1E","icon":"M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4","photo":"Clinician using AI software","img":"images/ai.jpg","pos":"40% 50%","alt":"Clinician reviewing imaging software across two monitors"},{"cat":"Digital Records","title":"Electronic Health Records: Getting It Right","desc":"Accurate, efficient record-keeping in electronic systems.","mins":270,"price":1100,"tone":"#3A4F5A","icon":"M14 3H6v18h12V9zM14 3v6h6M9 13h6M9 17h6","photo":"Nurse updating records on tablet","img":"images/tablet.jpg","pos":"50% 50%","alt":"Hand writing on a tablet with a stylus"},{"cat":"Cybersecurity","title":"Phishing, Ransomware and Practice Security","desc":"Spot suspicious emails and know what to do when systems are attacked.","mins":180,"price":850,"tone":"#174B62","icon":"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z","photo":"Practice reception computer","img":"images/reception.jpg","pos":"55% 45%","alt":"Doctor typing on a laptop at her desk"},{"cat":"Practice Technology","title":"Digital Practice Transformation for GPs","desc":"Plan and introduce the right technology for your practice.","mins":360,"price":1650,"tone":"#2C5E6E","icon":"M3 4h18v12H3zM8 20h8M12 16v4","photo":"GP practice front desk","img":"images/frontdesk.jpg","pos":"50% 50%","alt":"Modern practice reception desk with a display screen"},{"cat":"Digital Ethics","title":"Ethical, Ubuntu-Centred Use of Health Technology","desc":"Keep the person and community at the centre of digital care.","mins":210,"price":890,"tone":"#5B4A1E","icon":"M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z","photo":"Nurse explaining an app to a family","img":"images/nursefamily.jpg","pos":"55% 40%","alt":"Doctor speaking with a patient in a waiting area"},{"cat":"Telehealth","title":"Mobile Health Apps and Remote Monitoring","desc":"Use apps and connected devices to follow up patients at home.","mins":240,"price":1050,"tone":"#0E3242","icon":"M7 2h10v20H7zM11 18h2","photo":"Patient with a health app","img":"images/healthapp.jpg","pos":"55% 50%","alt":"Patient using a pulse oximeter with a phone app"},{"cat":"Practice Technology","title":"Data Literacy for Healthcare Teams","desc":"Read dashboards and use practice data to improve care.","mins":285,"price":1150,"tone":"#3A4F5A","icon":"M4 20V10M10 20V4M16 20v-7M22 20H2","photo":"Team reviewing a dashboard","img":"images/dashboard.jpg","pos":"50% 40%","alt":"Two colleagues reviewing data on clinical screens"},{"cat":"Digital Leadership","title":"Leading Digital Change in Healthcare Teams","desc":"Bring your team with you when introducing new systems.","mins":300,"price":1350,"tone":"#174B62","icon":"M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 2.2-5 5-5s5 2 5 5M12 20c0-3 2.2-5 5-5s5 2 5 5","photo":"Clinical team meeting","img":"images/teammeeting.jpg","pos":"50% 35%","alt":"Three colleagues in discussion around a meeting table"},{"cat":"Cybersecurity","title":"Secure Communication: WhatsApp, Email and Referrals","desc":"Share clinical information safely across everyday channels.","mins":150,"price":750,"tone":"#2C5E6E","icon":"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4","photo":"Doctor messaging on phone","img":"images/messaging.jpg","pos":"40% 50%","alt":"Doctor using a smartphone beside a laptop"}];
  var PER = 9, state = { cat: 'All', page: 1 };
  var e = function (v) { return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); };
  var price = function (p) { return 'R ' + String(p).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var dur = function (m) { var h = Math.floor(m / 60), r = m % 60; return r ? h + ' hrs ' + r + ' min' : h + ' hrs'; };
  var q = document.getElementById('f-q'), sort = document.getElementById('f-sort');
  var grid = document.getElementById('grid'), empty = document.getElementById('empty'), pager = document.getElementById('pager');
  var tabs = document.querySelectorAll('[data-cat]');
  function card(c) { return `<a href="course.html" class="card" style="display: flex; flex-direction: column; text-decoration: none; color: #252525; border-radius: 6px">
<div style="position: relative">
<img src="${e(c.img)}" alt="${e(c.alt)}" style="display: block; width: 100%; height: 220px; object-fit: cover; object-position: ${e(c.pos)}; border-radius: 4px; background: ${e(c.tone)}">
<span style="position: absolute; right: 10px; bottom: -14px; background: #0E3242; color: #FFFFFF; font-size: 13px; font-weight: 700; padding: 6px 12px; border-radius: 999px; border: 2px solid #FFFFFF">${e(c.priceLabel)}</span>
</div>
<div style="padding: 24px 12px 12px; display: flex; flex-direction: column; gap: 8px">
<span style="font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #8A6A12">${e(c.cat)}</span>
<h2 style="margin: 0; font-size: 19px; font-weight: 600; line-height: 1.3; color: #0E3242">${e(c.title)}</h2>
<p style="margin: 0; font-size: 14px; line-height: 1.55; color: #5A5E61">${e(c.desc)}</p>
<div style="margin-top: 8px; display: flex; gap: 20px; flex-wrap: wrap; font-size: 13px; color: #3B4548">
<span style="display: inline-flex; align-items: center; gap: 6px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${e(c.durLabel)}</span>
<span style="display: inline-flex; align-items: center; gap: 6px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/></svg>${e(c.lessons)} lessons</span>
<span style="display: inline-flex; align-items: center; gap: 6px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M9 13.5 8 21l4-2 4 2-1-7.5"/></svg>Certificate</span>
</div>
</div>
</a>`; }
  function update() {
    var needle = q.value.trim().toLowerCase();
    var list = COURSES.filter(function (c) {
      return (state.cat === 'All' || c.cat === state.cat) && (!needle || (c.title + ' ' + c.desc + ' ' + c.cat).toLowerCase().indexOf(needle) !== -1);
    });
    if (sort.value === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
    if (sort.value === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
    if (sort.value === 'short') list.sort(function (a, b) { return a.mins - b.mins; });
    if (sort.value === 'az') list.sort(function (a, b) { return a.title.localeCompare(b.title); });
    var nPages = Math.max(1, Math.ceil(list.length / PER));
    if (state.page > nPages) state.page = nPages;
    grid.innerHTML = list.slice((state.page - 1) * PER, state.page * PER).map(function (c) {
      return card(Object.assign({}, c, { priceLabel: price(c.price), durLabel: dur(c.mins), lessons: Math.max(6, Math.round(c.mins / 25)) }));
    }).join('');
    document.getElementById('count').textContent = list.length;
    document.getElementById('count-label').textContent = list.length === 1 ? 'course' : 'courses';
    empty.hidden = list.length !== 0;
    tabs.forEach(function (t) { var on = t.getAttribute('data-cat') === state.cat; t.className = on ? 'tab on' : 'tab'; t.setAttribute('aria-selected', on); });
    var html = '';
    if (nPages > 1) for (var n = 1; n <= nPages; n++) {
      var on = n === state.page;
      html += '<button type="button" data-page="' + n + '" aria-label="Page ' + n + '"' + (on ? ' aria-current="page"' : '') + ' style="width: 46px; height: 46px; border: 0; border-radius: 4px; font: inherit; font-size: 18px; cursor: pointer; background: ' + (on ? '#D6A82D' : '#EEF2F3') + '; color: ' + (on ? '#252525' : '#3B4548') + '; box-shadow: ' + (on ? '0 8px 18px rgba(214,168,45,.35)' : 'none') + '">' + n + '</button>';
    }
    pager.innerHTML = html;
  }
  function reset() { state.cat = 'All'; state.page = 1; q.value = ''; sort.value = 'featured'; update(); }
  var params = new URLSearchParams(location.search);
  if (params.get('q')) q.value = params.get('q');
  if (params.get('cat')) state.cat = params.get('cat');
  tabs.forEach(function (t) { t.addEventListener('click', function () { state.cat = t.getAttribute('data-cat'); state.page = 1; update(); }); });
  pager.addEventListener('click', function (ev) { var b = ev.target.closest('[data-page]'); if (!b) return; state.page = +b.getAttribute('data-page'); update(); grid.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  sort.addEventListener('change', function () { state.page = 1; update(); });
  q.addEventListener('input', function () { state.page = 1; update(); });
  document.getElementById('show-all').addEventListener('click', reset);
  update();
})();
