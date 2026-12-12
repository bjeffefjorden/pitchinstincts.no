/* Felles skript for pitchinstincts.no: språkpillen øverst (samme som Fotball | Futsal i appen). Ingen nettverk, ingen lagring.
   <nav class="langs" data-mode="...">:
     q      sider som velger språk med ?lang= (forsiden, /app, 404, /okt, /ovelse, /tavle, /statistikk): lenkene blir sti + ?lang=xx + hashen
            (en delt økt, øvelse eller tavle står i hashen og følger med), og valgt språk merkes etter <html lang>.
     hash   sider med én tekstblokk per språk og én topp (/privacy/): lenkene blir #xx, og valgt språk merkes etter data-lang.
     static sider med en topp i hver språkblokk (/support/, /android/, /guide/): valgt språk står i HTML-en; lenkene får med resten av
            hashen (#nb-player blir #en-player), så et åpent svar følger med til det andre språket. */
(function(){
  var d=document.documentElement;
  var WORD={nb:"Språk",en:"Language",pt:"Idioma",it:"Lingua",es:"Idioma",fr:"Langue",sv:"Språk",da:"Sprog",de:"Sprache",fi:"Kieli",ja:"言語"};
  function cur(mode){var l=mode==="hash"?d.getAttribute("data-lang"):d.lang;return String(l||"nb").slice(0,2).toLowerCase()}
  function sync(){
    var m=/^#(?:nb|en|pt|it|es|fr|sv|da|de|fi|ja)(-[a-z]+)$/.exec(location.hash),rest=m?m[1]:"";
    var navs=document.querySelectorAll("nav.langs");
    for(var i=0;i<navs.length;i++){
      var nav=navs[i],mode=nav.getAttribute("data-mode")||"q",l=cur(mode),as=nav.querySelectorAll("a[data-l]");
      for(var j=0;j<as.length;j++){
        var a=as[j],x=a.getAttribute("data-l");
        a.href=mode==="q"?location.pathname+"?lang="+x+location.hash:"#"+x+rest;
        if(mode==="static")continue;
        if(x===l){a.classList.add("on");a.setAttribute("aria-current","true")}else{a.classList.remove("on");a.removeAttribute("aria-current")}
      }
      if(mode==="static")continue;
      var word=WORD[l]||WORD.en,on=nav.querySelector(".menu a.on"),code=nav.querySelector('.seg a[data-l="'+l+'"]');
      var c=nav.querySelector(".cur"),s=nav.querySelector("summary");
      nav.setAttribute("aria-label",word);
      if(c&&code)c.firstChild.textContent=code.textContent;
      if(s&&on)s.setAttribute("aria-label",word+": "+on.textContent);
    }
  }
  function closeAll(except){var ds=document.querySelectorAll("details.langmenu[open]");for(var i=0;i<ds.length;i++)if(ds[i]!==except)ds[i].open=false}
  sync();
  window.addEventListener("hashchange",function(){closeAll();sync()});
  document.addEventListener("click",function(e){
    var dm=e.target.closest?e.target.closest("details.langmenu"):null;
    closeAll(dm);
    if(dm&&e.target.closest(".menu a"))dm.open=false;
  });
  document.addEventListener("keydown",function(e){
    if(e.key!=="Escape")return;
    var ds=document.querySelectorAll("details.langmenu[open]");
    for(var i=0;i<ds.length;i++){ds[i].open=false;var s=ds[i].querySelector("summary");if(s)s.focus()}
  });
})();
