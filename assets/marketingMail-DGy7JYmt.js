import{ap as f,aq as g,b1 as p,bi as m}from"./index-4Cc1d1bQ.js";const y=[{id:"neujahr",name:"Neujahrsgruss",betreff:"Frohe Festtage und ein erfolgreiches neues Jahr",titel:"Danke für Ihr Vertrauen",knopf:"Unsere Referenzen",link:"https://www.2r-metall.ch/referenzen/",text:`Sehr geehrte Damen und Herren

Im vergangenen Jahr durften wir mit Ihnen spannende Fassaden- und Metallbauprojekte umsetzen. Dafür danken wir Ihnen herzlich.

Wir wünschen Ihnen und Ihrem Team erholsame Festtage und freuen uns auf die Zusammenarbeit im neuen Jahr.

Freundliche Grüsse`},{id:"referenz",name:"Neue Referenz",betreff:"Neu fertiggestellt: ein Objekt von 2R Metall",titel:"Neue Referenz",knopf:"Objekt ansehen",link:"https://www.2r-metall.ch/referenzen/",text:`Guten Tag

Gerne zeigen wir Ihnen unser neustes Objekt: eine hinterlüftete Fassade, geplant, gefertigt und montiert aus einer Hand.

Planen Sie ein ähnliches Projekt? Wir beraten Sie gerne bereits in der Planungsphase.

Freundliche Grüsse`},{id:"leistungen",name:"Leistungen vorstellen",betreff:"Fassade, Metallbau und Blech aus einer Hand",titel:"Was wir für Sie tun",knopf:"Unsere Leistungen",link:"https://www.2r-metall.ch/unsere-leistungen/",text:`Guten Tag

2R Metall plant, fertigt und montiert Fassaden, Kantteile und Metallbau für Architekten, Generalunternehmer und Bauherren.

Gerne stellen wir uns Ihnen in einem kurzen Termin persönlich vor.

Freundliche Grüsse`},{id:"einladung",name:"Einladung",betreff:"Einladung: Werkstattbesuch bei 2R Metall",titel:"Sie sind eingeladen",knopf:"Jetzt anmelden",text:`Guten Tag

Wir öffnen unsere Werkstatt und zeigen Ihnen, wie aus der Planung fertige Fassadenelemente werden.

Datum: 
Zeit: 
Ort: 

Wir freuen uns auf Ihren Besuch.

Freundliche Grüsse`},{id:"leer",name:"Leer",betreff:"",titel:"",knopf:"",text:`Guten Tag



Freundliche Grüsse`}],w={firma:"2R Metall GmbH",adresse:"Eichwiesstrasse 18a, 8645 Rapperswil-Jona",telefon:"+41 44 521 48 48",email:"info@2r-metall.ch",website:"www.2r-metall.ch",zeile:"Fassaden · Metallbau · Blechtechnik"};let b=null;const u=async()=>b??(b=await p("files",m)),z=async()=>({...w,...await f(await u(),"_firma.json",{})}),M=async e=>g(await u(),"_firma.json",e),s=e=>e.replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n]),k=e=>e.trim().split(/\n{2,}/).map(n=>`<p style="margin:0 0 16px">${s(n).replace(/\n/g,"<br>")}</p>`).join(""),c=e=>e&&/^https:\/\//i.test(e.trim())?e.trim():e&&/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(e.trim())?`https://${e.trim()}`:"";function $(e,n,r={}){const a=r.vorschau?r.vorschau.logo??"":"cid:logo",t=r.vorschau?r.vorschau.bild??"":"cid:titelbild",i=c(e.link)||c(n.website),l=[n.firma,n.zeile].filter(o=>!!o).map(s).join(" · "),d=[n.adresse,n.telefon,n.email,n.website].filter(o=>!!o).map(s).join(" · "),h="font-family:'Segoe UI',Arial,Helvetica,sans-serif";return`<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#eef2f6">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f6"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:10px;overflow:hidden;${h}">
<tr><td style="background:#1c4c72;padding:22px 28px">${a?`<img src="${a}" alt="2R Metall" width="170" style="display:block;width:170px;height:auto;border:0">`:'<b style="color:#fff;font-size:22px">2R METALL</b>'}</td></tr>
${e.mitBild&&t?`<tr><td style="padding:0"><img src="${t}" alt="" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0"></td></tr>`:""}
<tr><td style="height:5px;background:#cccccc;font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:30px 28px 8px;color:#14212e;font-size:15px;line-height:1.6">
${e.titel?`<h1 style="margin:0 0 18px;font-size:26px;line-height:1.2;color:#1c4c72;font-weight:700">${s(e.titel)}</h1>`:""}
${k(e.text)}${e.absender?`<p style="margin:0 0 16px;font-weight:600">${s(e.absender).replace(/\n/g,"<br>")}</p>`:""}
</td></tr>
${e.knopf&&i?`<tr><td style="padding:4px 28px 30px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#1c4c72;border-radius:6px"><a href="${s(i)}" style="display:inline-block;padding:12px 24px;color:#ffffff;font-weight:700;font-size:15px;text-decoration:none;${h}">${s(e.knopf)}</a></td></tr></table></td></tr>`:""}
<tr><td style="background:#f1f4f7;padding:18px 28px;color:#5b6b7b;font-size:12px;line-height:1.6">
<b style="color:#14212e">${l}</b>${d?`<br>${d}`:""}<br>
Sie erhalten diese Nachricht, weil wir mit Ihnen in Kontakt stehen. Möchten Sie keine solchen Mails mehr? Eine kurze Antwort genügt.
</td></tr></table></td></tr></table></body></html>`}async function F(e,n=1200){const r=await createImageBitmap(e),a=Math.min(1,n/r.width),t=document.createElement("canvas");return t.width=Math.round(r.width*a),t.height=Math.round(r.height*a),t.getContext("2d").drawImage(r,0,0,t.width,t.height),new Promise((i,l)=>t.toBlob(d=>d?i(d):l(new Error("Bild konnte nicht umgewandelt werden")),"image/jpeg",.85))}async function I(e){const r=Math.round(510*e.height/e.width),a=document.createElement("canvas");return a.width=510,a.height=r,a.getContext("2d").drawImage(e,0,0,510,r),new Promise((t,i)=>a.toBlob(l=>l?t(l):i(new Error("Logo fehlt")),"image/png"))}function R(e){const n=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,r=new Set;return e.filter(a=>{var i;const t=(i=a.email)==null?void 0:i.trim().toLowerCase();return!t||!n.test(t)||r.has(t)?!1:(r.add(t),!0)})}export{w as F,y as M,R as a,M as b,F as c,z as f,I as l,$ as m};
