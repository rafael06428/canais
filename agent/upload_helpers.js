// Helpers pasted AFTER upload.js in YouTube Studio (keeps every JS call under the ~45 s tool limit).
//   await loadUp('<raw upload.json url>')     -> loads the jobs into window.__UP
//   window.__LONG = 'https://youtu.be/ID'       -> fills {LONG_URL} in Short descriptions
//   runJob('long') or runJob(i, 'YYYY-MM-DD HH:MM')   -> starts ytUpload in the background; poll window.__state + ' | ' + window.__res
//   (state 'need-screenshot': take a Claude_Browser__computer screenshot, then window.__shot = true)
//   finishShort()  -> after ytUpload returns: clicks Ok on "Ainda estamos verificando", waits for "Verificações concluídas",
//                     clicks #done-button until "Vídeo programado"/"Vídeo publicado"; poll window.__fin ('done' | 'timeout').
window.loadUp = async (u) => { window.__UP = await (await fetch(u, { cache: 'no-store' })).json(); return window.__UP.shorts.map((s, i) => i + ': ' + s.title); };
window.runJob = (which, when) => {
  const j = which === 'long' ? { ...window.__UP.long } : { ...window.__UP.shorts[which] };
  if (window.__LONG) j.description = j.description.split('{LONG_URL}').join(window.__LONG);
  if (when) { j.publish_at = when; j.leave_open = true; }
  window.__res = null; window.__state = 'start';
  ytUpload(j).then(r => window.__res = r).catch(e => window.__res = 'ERR ' + e);
  return 'started ' + j.title;
};
window.finishShort = () => {
  window.__fin = 'running';
  (async () => {
    const s = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 200; i++) {
      const txt = document.body.innerText;
      if (/Vídeo programado|Vídeo publicado/.test(txt)) { await s(1000); document.querySelector('ytcp-video-share-dialog #close-button')?.click(); window.__fin = 'done'; return; }
      const sp = document.querySelector('ytcp-uploads-still-processing-dialog');   // 'Processando vídeo ... ficará público em <date>' = scheduled OK
      if (sp && sp.offsetParent && /ficará público|will be public/i.test(sp.innerText)) { sp.querySelector('#close-button, ytcp-button')?.click(); window.__fin = 'done (processing dialog)'; return; }
      const ok = [...document.querySelectorAll('ytcp-button, tp-yt-paper-button, button')].find(b => /^\s*ok\s*$/i.test(b.innerText) && b.offsetParent);
      if (/Ainda estamos verificando/.test(txt) && ok) { ok.click(); await s(1500); continue; }
      const d = document.querySelector('ytcp-uploads-dialog');
      if (!d || !d.offsetParent) { window.__fin = 'no dialog (already closed?)'; return; }
      if (/Verificações concluídas|Nenhum problema encontrado/.test(d.innerText)) { d.querySelector('#done-button')?.click(); await s(3000); continue; }
      window.__fin = 'waiting checks ' + i; await s(2500);
    }
    window.__fin = 'timeout';
  })();
  return 'fin started';
};
'helpers ready';
