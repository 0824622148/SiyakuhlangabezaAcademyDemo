// Learning environment: lesson selection, completion and progress (front-end prototype only)
(function () {
  var MODS = [
    { label: 'Module 1', name: 'Why cybersecurity matters in healthcare', lessons: [['Welcome and course overview', '5:48'], ['Why health data is a target', '10:20'], ['Your role in protecting patients', '8:15']] },
    { label: 'Module 2', name: 'Recognising threats', lessons: [['Phishing and social engineering', '13:05'], ['Ransomware and its impact on a practice', '11:35'], ['Spotting suspicious links and attachments', '9:40']] },
    { label: 'Module 3', name: 'Protecting your practice', lessons: [['Passwords and multi-factor authentication', '10:10'], ['Securing devices and Wi-Fi', '12:00'], ['Responding to a security incident', '9:30']] },
    { label: 'Module 4', name: 'Assessment', lessons: [['Case review quiz', '15 questions', 'quiz']] }
  ];
  var PLAY = 'M5 3l14 9-14 9z', QUIZ = 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9';
  var flat = [];
  MODS.forEach(function (m, mi) { m.lessons.forEach(function (l, li) { flat.push({ mi: mi, title: l[0], len: l[1], quiz: l[2] === 'quiz', num: (mi + 1) + '.' + (li + 1), moduleLabel: m.label }); }); });
  var state = { cur: 4, done: [0, 1, 2, 3] };
  var $ = function (id) { return document.getElementById(id); };
  var isDone = function (i) { return state.done.indexOf(i) !== -1; };
  var CHECK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>';

  function sidebar() {
    var i = 0;
    return MODS.map(function (m) {
      var start = i, doneN = 0;
      var items = m.lessons.map(function () {
        var idx = i++, f = flat[idx], d = isDone(idx), on = idx === state.cur;
        if (d) doneN++;
        return '<button type="button" class="lesson' + (on ? ' on' : '') + '" data-i="' + idx + '"' + (on ? ' aria-current="true"' : '') + '>' +
          '<span style="width: 24px; height: 24px; flex: none; border-radius: 999px; display: flex; align-items: center; justify-content: center; margin-top: 1px; background: ' + (d ? '#174B62' : '#FFFFFF') + '; border: 1.5px solid ' + (d ? '#174B62' : on ? '#D6A82D' : '#C9C3B6') + '; color: #FFFFFF">' + (d ? CHECK : '') + '</span>' +
          '<span style="flex: 1; min-width: 0"><span style="display: block; font-size: 14px; line-height: 1.4; font-weight: ' + (on ? 600 : 500) + '; color: #0E3242">' + f.num + ' ' + f.title + '</span>' +
          '<span style="display: flex; align-items: center; gap: 6px; margin-top: 3px; font-size: 12px; color: #5A5E61"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="' + (f.quiz ? QUIZ : PLAY) + '"/></svg>' + (f.quiz ? 'Quiz' : 'Video') + ' · ' + f.len + '</span></span></button>';
      }).join('');
      return '<section style="padding: 14px 10px 8px; border-bottom: 1px solid #EFEBE3"><div style="display: flex; justify-content: space-between; align-items: baseline; padding: 0 10px 8px"><h3 style="margin: 0; font-size: 14px; font-weight: 700; color: #0E3242">' + m.label + ': ' + m.name + '</h3><span style="font-size: 12px; color: #5A5E61; white-space: nowrap; margin-left: 8px">' + doneN + '/' + m.lessons.length + '</span></div>' + items + '</section>';
    }).join('');
  }

  function render() {
    var c = flat[state.cur], pct = Math.round(state.done.length / flat.length * 100), d = isDone(state.cur);
    document.querySelectorAll('.js-bar').forEach(function (b) { b.style.width = pct + '%'; });
    $('top-progress').setAttribute('aria-valuenow', pct);
    $('pct').textContent = pct;
    $('done-count').textContent = state.done.length;
    $('len').textContent = c.len;
    $('eyebrow').textContent = c.moduleLabel + ' · Lesson ' + c.num;
    $('crumb').textContent = 'Lesson ' + c.num;
    $('lesson-title').textContent = c.title;
    $('done-label').textContent = d ? 'Completed' : 'Mark as complete';
    $('done-btn').style.background = d ? '#174B62' : '#FFFFFF';
    $('done-btn').style.color = d ? '#FFFFFF' : '#174B62';
    $('prev').disabled = state.cur === 0;
    $('next').disabled = state.cur === flat.length - 1;
    $('next-title').textContent = state.cur < flat.length - 1 ? flat[state.cur + 1].title : 'Course complete';
    $('modules').innerHTML = sidebar();
  }

  function tab(which) {
    var ov = which === 'overview';
    $('panel-overview').hidden = !ov; $('panel-res').hidden = ov;
    $('tab-overview').className = ov ? 'tab on' : 'tab'; $('tab-res').className = ov ? 'tab' : 'tab on';
    $('tab-overview').setAttribute('aria-selected', ov); $('tab-res').setAttribute('aria-selected', !ov);
  }

  $('modules').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-i]'); if (!b) return;
    state.cur = +b.getAttribute('data-i'); render();
  });
  $('done-btn').addEventListener('click', function () {
    state.done = isDone(state.cur) ? state.done.filter(function (x) { return x !== state.cur; }) : state.done.concat([state.cur]); render();
  });
  $('prev').addEventListener('click', function () { state.cur = Math.max(0, state.cur - 1); render(); });
  $('next').addEventListener('click', function () {
    if (!isDone(state.cur)) state.done = state.done.concat([state.cur]);
    state.cur = Math.min(flat.length - 1, state.cur + 1); render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('tab-overview').addEventListener('click', function () { tab('overview'); });
  $('tab-res').addEventListener('click', function () { tab('res'); });
  render();
})();
