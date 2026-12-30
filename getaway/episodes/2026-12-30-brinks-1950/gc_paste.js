window.gcPrep = async (job) => {
  const s = ms => new Promise(r => setTimeout(r, ms));
  const st = x => { window.__state = x; };
  st('fetching');
  const blobs = [];
  for (const u of job.files) { const r = await fetch(u); if (!r.ok) throw 'fetch ' + r.status + ' ' + u; blobs.push(await r.blob()); }
  const file = new File(blobs, job.name, { type: 'video/mp4' });
  st('opening dialog ' + Math.round(file.size / 1e6) + 'MB');
  let inp; for (let i = 0; i < 30 && !(inp = document.querySelector('ytcp-uploads-file-picker input[type=file]')); i++) await s(500);
  if (!inp) throw 'no file input';
  const dt = new DataTransfer(); dt.items.add(file); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true }));
  let d; for (let i = 0; i < 60; i++) { d = document.querySelector('ytcp-uploads-dialog'); if (d && d.querySelectorAll('#textbox[contenteditable=true]').length >= 2) break; await s(500); }
  await s(4000); st('details');   // YouTube fills the title with the file name a moment later: wait, then overwrite and verify
  const boxes = [...d.querySelectorAll('#textbox[contenteditable=true]')];
  const set = (el, t) => { el.focus(); const r = document.createRange(); r.selectNodeContents(el); const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand('insertText', false, t); el.dispatchEvent(new Event('input', { bubbles: true })); sel.removeAllRanges(); };
  for (let k = 0; k < 3; k++) {
    set(boxes[0], job.title.slice(0, 100)); set(boxes[1], job.description.slice(0, 4900)); await s(1500);
    if (boxes[0].innerText.trim() === job.title.slice(0, 100).trim() && boxes[1].innerText.trim().length > 10) break;
  }
  if (job.thumb) {   // only works once the channel is phone-verified
    try {
      const tb = await (await fetch(job.thumb)).blob();
      const ti = d.querySelector('#file-loader');
      if (ti && !ti.disabled) { const t2 = new DataTransfer(); t2.items.add(new File([tb], 'thumb.jpg', { type: 'image/jpeg' })); ti.files = t2.files; ti.dispatchEvent(new Event('change', { bubbles: true })); await s(2500); }
    } catch (e) { console.log('thumb skipped', e); }
  }
  d.querySelector('tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]')?.click();
  d.querySelector('#toggle-button')?.click(); await s(1500);
  for (const n of ['VIDEO_HAS_ALTERED_CONTENT_YES', 'VIDEO_PAID_PRODUCT_PLACEMENT_NO']) d.querySelector(`tp-yt-paper-radio-button[name=${n}]`)?.click();
  if (job.tags && job.tags.length) {
    const ti = d.querySelector('input[aria-label="Tags"]');
    if (ti) { ti.focus(); document.execCommand('insertText', false, job.tags.join(',') + ','); await s(400); ti.dispatchEvent(new Event('change', { bubbles: true })); ti.blur(); await s(500); }
  }
  const pick = async (sel, label) => {   // dropdowns: video language, category (lists are long: search all items, scroll, click)
    const el = d.querySelector(sel); if (!el) return;
    (el.querySelector('ytcp-dropdown-trigger, #trigger, [role=button]') || el).click(); await s(1200);
    const it = [...document.querySelectorAll('tp-yt-paper-item, [role=option]')].find(e => e.innerText.trim() === label);
    if (it) { it.scrollIntoView({ block: 'center' }); await s(300); it.click(); }
    else (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
    await s(700);
  };
  for (let k = 0; k < 3 && boxes[0].innerText.trim() !== job.title.slice(0, 100).trim(); k++) {   // re-check after the dropdowns
    set(boxes[0], job.title.slice(0, 100)); set(boxes[1], job.description.slice(0, 4900)); await s(1500);
  }
  if (boxes[0].innerText.trim() !== job.title.slice(0, 100).trim()) throw 'title did not stick: ' + boxes[0].innerText;
  window.__alt = !!d.querySelector('tp-yt-paper-radio-button[name=VIDEO_HAS_ALTERED_CONTENT_YES][aria-checked=true], tp-yt-paper-radio-button[name=VIDEO_HAS_ALTERED_CONTENT_YES][checked]');
  await s(500); st('steps');
  for (let i = 0; i < 3; i++) { d.querySelector('#next-button').click(); await s(1800); }
  window.__d = d; window.__link = [...d.querySelectorAll('a')].map(a => a.href).find(h => /shorts\/|youtu\.be\//.test(h)) || '';
  if (!d.querySelector('ytcp-visibility-scheduler')?.offsetParent) { d.querySelector('#second-container-expand-button')?.click(); await s(1200); }
  const sch = d.querySelector('ytcp-visibility-scheduler'); sch.querySelector('#datepicker-trigger ytcp-dropdown-trigger').click(); await s(1200);
  st('cal'); return window.__link;
};

window.gcSchedule = async (d, when) => {
  const s = ms => new Promise(r => setTimeout(r, ms));
  const [ymd, hm] = when.split(' '); const [Y, M, D] = ymd.split('-').map(Number); const [hh, mm] = hm.split(':').map(Number);
  const MON = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
  if (!d.querySelector('ytcp-visibility-scheduler')?.offsetParent) { d.querySelector('#second-container-expand-button')?.click(); await s(1200); }
  const sch = d.querySelector('ytcp-visibility-scheduler'); if (!sch) throw 'no scheduler';
  const ti = sch.querySelector('tp-yt-paper-input input, input');
  const hmTxt = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  ti.focus(); ti.select(); document.execCommand('insertText', false, hmTxt);
  ti.dispatchEvent(new Event('input', { bubbles: true })); ti.dispatchEvent(new Event('change', { bubbles: true }));
  for (const t of ['keydown', 'keypress', 'keyup']) ti.dispatchEvent(new KeyboardEvent(t, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true }));
  await s(700); ti.blur(); await s(900);
  if (!document.querySelector('ytcp-date-picker')?.offsetParent) { sch.querySelector('#datepicker-trigger ytcp-dropdown-trigger').click(); await s(1200); }
  let months = [];
  for (let i = 0; i < 30 && !months.length; i++) { const dp = document.querySelector('ytcp-date-picker'); months = dp ? [...dp.querySelectorAll('.calendar-month')] : []; if (!months.length) await s(500); }
  const m = months.find(x => (x.getAttribute('aria-label') || '').trim() === `${MON[M - 1]} de ${Y}`);
  if (!m) throw 'month not found ' + MON[M - 1] + ' ' + Y + ' in [' + months.map(x => x.getAttribute('aria-label')).join(',') + '] (take a screenshot first if empty)';
  const day = [...m.querySelectorAll('.calendar-day')].find(x => x.innerText.trim() === String(D) && !/disabled/.test(x.className));
  if (!day) throw 'day not selectable ' + D;
  day.click(); await s(1200);   // clicar no dia fecha o calendário
  if (JSON.parse(sch.getAttribute('model') || '{}').selectedTimeOfDayValue !== hh * 3600 + mm * 60) {
    ti.click(); ti.focus(); await s(900);
    const opt = [...document.querySelectorAll('tp-yt-paper-item, [role=option]')].find(e => e.innerText.trim() === hmTxt);
    if (opt) { opt.scrollIntoView({ block: 'center' }); await s(300); opt.click(); await s(1000); }
  }
  const mo = JSON.parse(sch.getAttribute('model') || '{}');
  const ok = mo.date && mo.date.year === Y && mo.date.month === M - 1 && mo.date.day === D && mo.selectedTimeOfDayValue === hh * 3600 + mm * 60 && (mo.selectedTimezoneIndex || 0) === 0;
  if (!ok) throw 'schedule did not stick: ' + sch.getAttribute('model');
  if (!/Programar|Schedule/.test(d.querySelector('#done-button').innerText)) throw 'done button is not Programar';
};

window.gcFinish = async (when) => {
  const s = ms => new Promise(r => setTimeout(r, ms)); const st = x => { window.__state = x; };
  const d = window.__d; st('schedule'); await window.gcSchedule(d, when);
  const done = d.querySelector('#done-button'); st('wait-enabled');
  for (let i = 0; i < 1800 && done.getAttribute('aria-disabled') === 'true'; i++) await s(1000);
  window.__link = [...d.querySelectorAll('a')].map(a => a.href).find(h => /shorts\/|youtu\.be\//.test(h)) || window.__link;
  for (let i = 0; i < 2400; i++) { const p = d.querySelector('ytcp-video-upload-progress, .progress-label')?.innerText || ''; if (!/Envio em|Enviando|Uploading/.test(p)) break; st('bytes ' + p.slice(0, 50)); await s(1000); }
  done.click(); await s(3000);
  for (let i = 0; i < 600; i++) {
    const bt = document.body.innerText;
    if (/Vídeo programado|Video scheduled|ficará público|will become public|Vídeo publicado/.test(bt)) { st('scheduled'); document.querySelector('ytcp-video-share-dialog #close-button')?.click(); return window.__link; }
    const pop = [...document.querySelectorAll('ytcp-uploads-still-processing-dialog, ytcp-dialog, tp-yt-paper-dialog')].find(x => x.offsetParent && /Ainda estamos verificando|still checking/i.test(x.innerText));
    if (pop) { const ok = [...pop.querySelectorAll('ytcp-button, button')].find(b => /^\s*(Ok|OK|Entendi)\s*$/.test(b.innerText)); ok?.click(); st('checks popup ok'); await s(2000); continue; }
    if (d.offsetParent && done.getAttribute('aria-disabled') !== 'true' && /Verificações concluídas|Nenhum problema|Checks complete/i.test(d.innerText)) { done.click(); st('clicked programar again'); await s(3000); continue; }
    st('waiting ' + i); await s(2000);
  }
  st('timeout'); return window.__link;
};
'ready';
window.gcRun = async (k) => { const u = JSON.parse(localStorage.getItem('gcU')); const it = Object.assign({}, u.items[k]); if (localStorage.getItem('gcLong')) it.description = it.description.replace('{LONG_URL}', localStorage.getItem('gcLong')); return window.gcPrep(it); };
'ready2';
// 2026-12-30: resume helper when gcPrep throws "title did not stick" (dialog open, file already set): click inside the title box first, then gcResume2(k)
window.gcResume2 = async (k) => {
  const s = ms => new Promise(r => setTimeout(r, ms)); const st = x => { window.__state = x; };
  const u = JSON.parse(localStorage.getItem('gcU')); const job = Object.assign({}, u.items[k]); job.description = job.description.replace('{LONG_URL}', localStorage.getItem('gcLong'));
  const d = document.querySelector('ytcp-uploads-dialog'); st('details');
  const boxes = [...d.querySelectorAll('#textbox[contenteditable=true]')];
  const set = (el, t) => { el.focus(); const r = document.createRange(); r.selectNodeContents(el); const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand('insertText', false, t); el.dispatchEvent(new Event('input', { bubbles: true })); sel.removeAllRanges(); };
  for (let k2 = 0; k2 < 3; k2++) { set(boxes[0], job.title.slice(0, 100)); set(boxes[1], job.description.slice(0, 4900)); await s(1500); if (boxes[0].innerText.trim() === job.title.trim() && boxes[1].innerText.trim().length > 10) break; }
  d.querySelector('tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]')?.click();
  if (!d.querySelector('tp-yt-paper-radio-button[name=VIDEO_HAS_ALTERED_CONTENT_YES]')?.offsetParent) { d.querySelector('#toggle-button')?.click(); await s(1500); }
  for (const n of ['VIDEO_HAS_ALTERED_CONTENT_YES', 'VIDEO_PAID_PRODUCT_PLACEMENT_NO']) d.querySelector(`tp-yt-paper-radio-button[name=${n}]`)?.click();
  await s(500);
  if (boxes[0].innerText.trim() !== job.title.trim()) throw 'title did not stick: ' + boxes[0].innerText;
  const ar = d.querySelector('tp-yt-paper-radio-button[name=VIDEO_HAS_ALTERED_CONTENT_YES]'); window.__alt = ar ? ar.getAttribute('aria-checked') : 'none';
  st('steps'); for (let i = 0; i < 3; i++) { d.querySelector('#next-button').click(); await s(1800); }
  window.__d = d; window.__link = [...d.querySelectorAll('a')].map(a => a.href).find(h => /shorts\/|youtu\.be\//.test(h)) || '';
  if (!d.querySelector('ytcp-visibility-scheduler')?.offsetParent) { d.querySelector('#second-container-expand-button')?.click(); await s(1200); }
  d.querySelector('ytcp-visibility-scheduler #datepicker-trigger ytcp-dropdown-trigger').click(); await s(1200);
  st('cal'); return window.__link;
};
