// Course catalogue: search, category filter and sort (front-end prototype only)
(function () {
  var COURSES = [
 {
  "cat": "Cybersecurity",
  "title": "Cybersecurity Basics for Healthcare Professionals",
  "desc": "Protect patient information and your practice from everyday cyber threats.",
  "mins": 240,
  "price": 950,
  "tone": "#174B62",
  "icon": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  "photo": "Clinician at a secure workstation",
  "img": "/_blob/09a3bf3d2144cc8f31aa2568df93fbcd",
  "pos": "50% 40%",
  "alt": "Two clinicians reviewing information on a computer screen"
 },
 {
  "cat": "Data Privacy",
  "title": "POPIA and Patient Data Protection",
  "desc": "Handle, store and share patient information lawfully and confidently.",
  "mins": 210,
  "price": 890,
  "tone": "#0E3242",
  "icon": "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  "photo": "Reviewing patient records",
  "img": "/_blob/ac0042ee1f65164d9f199f353dfe9364",
  "pos": "45% 50%",
  "alt": "Clinician holding a tablet beside a colleague"
 },
 {
  "cat": "Telehealth",
  "title": "Telehealth and Virtual Consultations",
  "desc": "Run safe, effective video and phone consultations with patients.",
  "mins": 300,
  "price": 1250,
  "tone": "#2C5E6E",
  "icon": "M3 6h12v12H3zM15 10l6-3v10l-6-3",
  "photo": "Doctor on a video consult",
  "img": "/_blob/417b29575058d89f3b1fdf2fee6facc7",
  "pos": "45% 60%",
  "alt": "Doctor speaking with a patient on a laptop video call"
 },
 {
  "cat": "AI & Innovation",
  "title": "AI in Clinical Practice: Opportunities and Risks",
  "desc": "Understand where AI tools help, where they fail and how to use them safely.",
  "mins": 300,
  "price": 1450,
  "tone": "#5B4A1E",
  "icon": "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4",
  "photo": "Clinician using AI software",
  "img": "/_blob/5a849d91eea0917cf316b3a61fa3c969",
  "pos": "40% 50%",
  "alt": "Clinician reviewing imaging software across two monitors"
 },
 {
  "cat": "Digital Records",
  "title": "Electronic Health Records: Getting It Right",
  "desc": "Accurate, efficient record-keeping in electronic systems.",
  "mins": 270,
  "price": 1100,
  "tone": "#3A4F5A",
  "icon": "M14 3H6v18h12V9zM14 3v6h6M9 13h6M9 17h6",
  "photo": "Nurse updating records on tablet",
  "img": "/_blob/024f1a74e46ce643b4c51a11cbd6e94f",
  "pos": "50% 50%",
  "alt": "Hand writing on a tablet with a stylus"
 },
 {
  "cat": "Cybersecurity",
  "title": "Phishing, Ransomware and Practice Security",
  "desc": "Spot suspicious emails and know what to do when systems are attacked.",
  "mins": 180,
  "price": 850,
  "tone": "#174B62",
  "icon": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  "photo": "Practice reception computer",
  "img": "/_blob/a9a958227ba851350d6676edda90dc31",
  "pos": "55% 45%",
  "alt": "Doctor typing on a laptop at her desk"
 },
 {
  "cat": "Practice Technology",
  "title": "Digital Practice Transformation for GPs",
  "desc": "Plan and introduce the right technology for your practice.",
  "mins": 360,
  "price": 1650,
  "tone": "#2C5E6E",
  "icon": "M3 4h18v12H3zM8 20h8M12 16v4",
  "photo": "GP practice front desk",
  "img": "/_blob/0cfab1650c61bd4659b4e3a39c2a5d15",
  "pos": "50% 50%",
  "alt": "Modern practice reception desk with a display screen"
 },
 {
  "cat": "Digital Ethics",
  "title": "Ethical, Ubuntu-Centred Use of Health Technology",
  "desc": "Keep the person and community at the centre of digital care.",
  "mins": 210,
  "price": 890,
  "tone": "#5B4A1E",
  "icon": "M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z",
  "photo": "Nurse explaining an app to a family",
  "img": "/_blob/4d0bb7c872bdb0d398555da2c809cfd3",
  "pos": "55% 40%",
  "alt": "Doctor speaking with a patient in a waiting area"
 },
 {
  "cat": "Telehealth",
  "title": "Mobile Health Apps and Remote Monitoring",
  "desc": "Use apps and connected devices to follow up patients at home.",
  "mins": 240,
  "price": 1050,
  "tone": "#0E3242",
  "icon": "M7 2h10v20H7zM11 18h2",
  "photo": "Patient with a health app",
  "img": "/_blob/612d79df1c8dfac93d9f53141a9e0d58",
  "pos": "55% 50%",
  "alt": "Patient using a pulse oximeter with a phone app"
 },
 {
  "cat": "Practice Technology",
  "title": "Data Literacy for Healthcare Teams",
  "desc": "Read dashboards and use practice data to improve care.",
  "mins": 285,
  "price": 1150,
  "tone": "#3A4F5A",
  "icon": "M4 20V10M10 20V4M16 20v-7M22 20H2",
  "photo": "Team reviewing a dashboard",
  "img": "/_blob/3b5a57bd617fe557d3baa02c7e12b025",
  "pos": "50% 40%",
  "alt": "Two colleagues reviewing data on clinical screens"
 },
 {
  "cat": "Digital Leadership",
  "title": "Leading Digital Change in Healthcare Teams",
  "desc": "Bring your team with you when introducing new systems.",
  "mins": 300,
  "price": 1350,
  "tone": "#174B62",
  "icon": "M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 2.2-5 5-5s5 2 5 5M12 20c0-3 2.2-5 5-5s5 2 5 5",
  "photo": "Clinical team meeting",
  "img": "/_blob/c53954891c9d6c35f6c15a87ad947870",
  "pos": "50% 35%",
  "alt": "Three colleagues in discussion around a meeting table"
 },
 {
  "cat": "Cybersecurity",
  "title": "Secure Communication: WhatsApp, Email and Referrals",
  "desc": "Share clinical information safely across everyday channels.",
  "mins": 150,
  "price": 750,
  "tone": "#2C5E6E",
  "icon": "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  "photo": "Doctor messaging on phone",
  "img": "/_blob/ef50e5ead1e5d5394b6c68663522e562",
  "pos": "40% 50%",
  "alt": "Doctor using a smartphone beside a laptop"
 }
];
  var e = function (v) { return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); };
  var price = function (p) { return 'R ' + String(p).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var dur = function (m) { var h = Math.floor(m / 60), r = m % 60; return r ? h + ' hrs ' + r + ' min' : h + ' hrs'; };
  var cat = document.getElementById('f-cat'), q = document.getElementById('f-q'), sort = document.getElementById('f-sort');
  var grid = document.getElementById('grid'), empty = document.getElementById('empty'), clear = document.getElementById('clear');
  function card(c) { return `<article class="card" style="background: #FFFFFF; border: 1px solid #E6E1D7; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column">
<div style="padding: 10px 10px 0">
<img src="${e(c.img)}" alt="${e(c.alt)}" style="display: block; width: 100%; height: 172px; object-fit: cover; object-position: ${e(c.pos)}; border-radius: 12px; background: ${e(c.tone)}">
</div>
<div style="padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 10px; flex: 1">
<span style="align-self: flex-start; font-size: 12px; font-weight: 600; color: #174B62; background: #EAF0F2; padding: 5px 10px; border-radius: 999px">${e(c.cat)}</span>
<h2 style="margin: 0; font-size: 17px; line-height: 1.35; font-weight: 600; color: #0E3242">${e(c.title)}</h2>
<p style="margin: 0; font-size: 14px; line-height: 1.55; color: #5A5E61">${e(c.desc)}</p>
<div style="margin-top: auto; padding-top: 14px; border-top: 1px solid #EFEBE3; display: flex; align-items: center; justify-content: space-between">
<span style="display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: #5A5E61"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${e(c.durLabel)}</span>
<span style="font-size: 17px; font-weight: 700; color: #0E3242">${e(c.priceLabel)}</span>
</div>
<a href="learn.html" class="btn-navy" style="display: flex; align-items: center; justify-content: center; height: 44px; border-radius: 10px; font-weight: 600; font-size: 14px">View course</a>
</div>
</article>`; }
  function update() {
    var needle = q.value.trim().toLowerCase();
    var list = COURSES.filter(function (c) {
      return (cat.value === 'All categories' || c.cat === cat.value) &&
        (!needle || (c.title + ' ' + c.desc + ' ' + c.cat).toLowerCase().indexOf(needle) !== -1);
    });
    if (sort.value === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
    if (sort.value === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
    if (sort.value === 'short') list.sort(function (a, b) { return a.mins - b.mins; });
    if (sort.value === 'az') list.sort(function (a, b) { return a.title.localeCompare(b.title); });
    grid.innerHTML = list.map(function (c) { return card(Object.assign({}, c, { priceLabel: price(c.price), durLabel: dur(c.mins) })); }).join('');
    document.getElementById('count').textContent = list.length;
    document.getElementById('count-label').textContent = list.length === 1 ? 'course' : 'courses';
    empty.hidden = list.length !== 0;
    clear.hidden = !(cat.value !== 'All categories' || needle || sort.value !== 'featured');
  }
  function reset() { cat.value = 'All categories'; q.value = ''; sort.value = 'featured'; update(); }
  var params = new URLSearchParams(location.search);
  if (params.get('q')) q.value = params.get('q');
  if (params.get('cat')) cat.value = params.get('cat');
  [cat, sort].forEach(function (el) { el.addEventListener('change', update); });
  q.addEventListener('input', update);
  clear.addEventListener('click', reset);
  document.getElementById('show-all').addEventListener('click', reset);
  update();
})();
