"use strict";
window.SpeedstuShell=Object.freeze({
 language(){const m=document.cookie.match(/(?:^|; )speedstu_lang=(fr|en)(?:;|$)/);return m?m[1]:(navigator.language.toLowerCase().startsWith("fr")?"fr":"en")},
 setLanguage(lang){if(lang!=="fr"&&lang!=="en")return; if(location.protocol==="https:")document.cookie="speedstu_lang="+lang+"; Domain=speedstu.tech; Path=/; Max-Age=31536000; SameSite=Lax; Secure"},
 translate(lang){document.querySelectorAll("[data-shell-fr]").forEach(el=>{if(!el.dataset.shellEn)el.dataset.shellEn=el.textContent;el.textContent=lang==="fr"?el.dataset.shellFr:el.dataset.shellEn})}
});
