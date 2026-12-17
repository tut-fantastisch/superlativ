/* DTFH · anonyme Nutzungsstatistik
   Hier die Web-App-URL aus Apps Script einfügen (zwischen die Anführungszeichen).
   Solange das Feld leer ist, wird nichts gesendet. */
const STATS_URL = '';

(function () {
  function anonId() {
    try {
      let id = localStorage.getItem('dtfh-anon');
      if (!id) {
        id = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 6);
        localStorage.setItem('dtfh-anon', id);
      }
      return id;
    } catch (e) { return ''; }
  }
  function geraet() {
    try { return matchMedia('(max-width: 700px)').matches ? 'mobil' : 'desktop'; } catch (e) { return 'desktop'; }
  }
  window.dtfhTrack = function (ereignis, extra) {
    if (!STATS_URL) return;
    try {
      const data = Object.assign({
        tool: document.body.dataset.tool || 'unbekannt',
        ereignis: ereignis,
        geraet: geraet(),
        anon: anonId()
      }, extra || {});
      fetch(STATS_URL, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data)
      }).catch(function () {});
    } catch (e) {}
  };
  document.addEventListener('DOMContentLoaded', function () { window.dtfhTrack('seite'); });
})();
