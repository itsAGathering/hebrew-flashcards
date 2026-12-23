// Loads the word lists (words/*.json), then the app. New words appear just by updating those files.
(async () => {
  const names = ["bereishit","gemara","hebrew","tefilah","yeshivish"];
  const load = () => Promise.all(names.map(async n => { const r = await fetch(`words/${n}.json`); if(!r.ok) throw new Error(n); return r.text(); }));
  if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
  let texts;
  try{
    texts = await load();
    window.WORDS = Object.fromEntries(names.map((n,i)=>[n, JSON.parse(texts[i])]));
  }catch(e){
    document.body.innerHTML = '<div id="failed"><h1>Couldn’t load the words</h1><p>Check your connection, then try again. Your progress is safe.</p><button class="iconbtn" onclick="location.reload()">Try again</button></div>';
    return;
  }
  // when the app has been open a long time, look for new words
  let checked = Date.now();
  window.checkForWords = async changed => {
    if(Date.now()-checked < 30*60e3) return;
    checked = Date.now();
    try{ const t = await load(); if(t.some((x,i)=>x!==texts[i])) changed(); }catch(e){}
  };
  const s = document.createElement("script"); s.src = "app.js"; document.body.append(s);
})();
