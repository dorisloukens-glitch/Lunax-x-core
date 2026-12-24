/* LUNAX X-CORE : ZOUTI VAG 2 nan Espas (V26): Edikasyon, Lojistik, Rechèch, Design (SVG). Mande SQL 17. Tout travay fèt nan navigatè a. */
(function(){
"use strict";
const D={ // [fr, ht, en, es, pt]
 t_edu:["Cours","Kou","Courses","Cursos","Cursos"],t_logi:["Logistique","Lojistik","Logistics","Logística","Logística"],t_res:["Recherche","Rechèch","Research","Investigación","Pesquisa"],t_svg:["Design SVG","Design SVG","SVG Design","Diseño SVG","Design SVG"],
 y_add:["Ajouter","Ajoute","Add","Añadir","Adicionar"],y_del:["Supprimer","Efase","Delete","Eliminar","Excluir"],y_none:["Aucune donnée.","Pa gen done.","No data.","Sin datos.","Sem dados."],
 y_course:["Titre du cours","Tit kou a","Course title","Título del curso","Título do curso"],y_lesson:["Nouvelle leçon","Nouvo leson","New lesson","Nueva lección","Nova lição"],y_progress:["Progression globale","Pwogrè total","Overall progress","Progreso global","Progresso geral"],y_lessons:["leçons","leson","lessons","lecciones","lições"],
 y_item:["Article","Atik","Item","Artículo","Item"],y_qty:["Quantité","Kantite","Quantity","Cantidad","Quantidade"],y_min:["Seuil minimum","Minimòm alèt","Minimum level","Nivel mínimo","Nível mínimo"],y_price:["Prix unitaire","Pri inite","Unit price","Precio unitario","Preço unitário"],
 y_stock:["Stock","Envantè","Stock","Inventario","Estoque"],y_orders:["Commandes","Kòmand","Orders","Pedidos","Pedidos"],y_value:["Valeur du stock","Valè envantè a","Stock value","Valor del inventario","Valor do estoque"],y_low:["Stock bas","Envantè ba","Low stock","Stock bajo","Estoque baixo"],
 y_customer:["Client","Kliyan","Customer","Cliente","Cliente"],y_what:["Description","Deskripsyon","Description","Descripción","Descrição"],y_amount:["Montant","Montan","Amount","Monto","Valor"],y_status:["Statut","Estati","Status","Estado","Status"],
 o_new:["Nouvelle","Nouvèl","New","Nueva","Nova"],o_prep:["Préparation","Preparasyon","Preparing","Preparando","Preparando"],o_ship:["Expédiée","Voye","Shipped","Enviada","Enviada"],o_done:["Livrée","Livre","Delivered","Entregada","Entregue"],o_cancel:["Annulée","Anile","Canceled","Cancelada","Cancelada"],y_all:["Tous","Tout","All","Todos","Todos"],
 y_rtitle:["Titre","Tit","Title","Título","Título"],y_author:["Auteur","Otè","Author","Autor","Autor"],y_year:["Année","Ane","Year","Año","Ano"],y_url:["Lien (https)","Lyen (https)","Link (https)","Enlace (https)","Link (https)"],y_rnote:["Note / résumé","Nòt / rezime","Note / summary","Nota / resumen","Nota / resumo"],y_search:["Rechercher","Chèche","Search","Buscar","Buscar"],y_cite:["Format de citation (export)","Fòma sitasyon (ekspò)","Citation format (export)","Formato de cita (exportar)","Formato de citação (exportar)"],
 y_w:["Largeur","Lajè","Width","Ancho","Largura"],y_h:["Hauteur","Wotè","Height","Alto","Altura"],y_bg:["Fond","Fon","Background","Fondo","Fundo"],y_rect:["Rectangle","Rektang","Rectangle","Rectángulo","Retângulo"],y_circle:["Cercle","Sèk","Circle","Círculo","Círculo"],y_text:["Texte","Tèks","Text","Texto","Texto"],
 y_shapes:["Éléments","Eleman yo","Elements","Elementos","Elementos"],y_preview:["Aperçu","Apèsi","Preview","Vista previa","Prévia"],y_color:["Couleur","Koulè","Color","Color","Cor"],y_size:["Taille","Gwosè","Size","Tamaño","Tamanho"],y_dl:["Utilisez « Télécharger » pour obtenir le fichier .svg.","Itilize « Telechaje » pou jwenn fichye .svg a.","Use “Download” to get the .svg file.","Usa «Descargar» para obtener el archivo .svg.","Use “Baixar” para obter o arquivo .svg."]
};
if(window.LX&&LX.extend)LX.extend(D);
const t=k=>window.LX?window.LX.T(k):k;
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function btn(label,cls,fn){const b=el("button","btn "+(cls||""),label);b.type="button";if(fn)b.onclick=fn;return b}
function parse(c,fb){try{const v=JSON.parse(c);return v&&typeof v==="object"?v:fb}catch(e){return fb}}
function inp(type,ph,val,ro){const i=el("input");i.type=type;if(ph)i.placeholder=ph;if(val!=null)i.value=val;i.disabled=!!ro;i.style.margin="0";return i}
function sel(opts,val,ro){const s=el("select");opts.forEach(([v,l])=>{const o=el("option",null,l);o.value=v;s.appendChild(o)});s.value=val;s.disabled=!!ro;s.style.cssText="margin:0;width:auto";return s}
const fmtN=n=>Math.round(n*100)/100;
function csvOut(rows){return rows.map(r=>r.map(x=>{x=String(x==null?"":x);return /[",\n;]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x}).join(",")).join("\n")}
function addRow(box,fields,onAdd,ro){if(ro)return;const w=el("div");w.style.cssText="display:flex;flex-direction:column;gap:6px;margin-bottom:10px";fields.forEach(f=>w.appendChild(f));w.appendChild(btn("+ "+t("y_add"),"",()=>onAdd()));box.appendChild(w)}
function bar(pct,color){const w=el("div");w.style.cssText="background:#ffffff10;border-radius:6px;height:10px;overflow:hidden;margin:4px 0";const f=el("div");f.style.cssText="height:100%;width:"+Math.max(0,Math.min(100,pct))+"%;background:"+(color||"#69f59f");w.appendChild(f);return w}
const card=()=>{const c=el("div","glass");c.style.cssText="padding:10px;margin-bottom:8px";return c};
const safeUrl=u=>{try{const x=new URL(u);return x.protocol==="https:"?x.href:""}catch(e){return ""}};
const color=c=>/^#[0-9a-f]{3,8}$/i.test(c||"")?c:"#ffffff";
const xml=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

/* ===== 1. KOU (Edikasyon) ===== */
const EDU={key:"edu",center:"Education & Learning Center",status:"a",ext:".csv",blank:()=>JSON.stringify({c:[]}),
 exportText:c=>csvOut([["course","lesson","done"]].concat((parse(c,{c:[]}).c||[]).flatMap(k=>(k.l||[]).map(l=>[k.t,l.n,l.d?1:0])))),
 render(root,ctx){
  const st=Object.assign({c:[]},parse(ctx.content,{}));const form=el("div"),out=el("div");root.append(form,out);
  const ti=inp("text",t("y_course"),"",ctx.ro);const save=()=>ctx.update(JSON.stringify(st));
  addRow(form,[ti],()=>{if(!ti.value.trim())return;st.c.push({t:ti.value.trim().slice(0,120),l:[]});ti.value="";save();draw()},ctx.ro);
  function draw(){out.textContent="";if(!st.c.length){out.appendChild(el("div","small",t("y_none")));return}
   const all=st.c.reduce((a,k)=>a+k.l.length,0),dn=st.c.reduce((a,k)=>a+k.l.filter(x=>x.d).length,0);
   const top=card();top.append(el("b",null,t("y_progress")+": "+(all?Math.round(dn/all*100):0)+"%"),bar(all?dn/all*100:0,"#5eeaff"),el("div","small",dn+"/"+all+" "+t("y_lessons")));out.appendChild(top);
   st.c.forEach((k,ci)=>{const c=card();const h=el("div","row between");h.append(el("b",null,k.t));if(!ctx.ro)h.appendChild(btn(t("y_del"),"mini secondary",()=>{st.c.splice(ci,1);save();draw()}));c.appendChild(h);
    const d=k.l.filter(x=>x.d).length;c.append(bar(k.l.length?d/k.l.length*100:0),el("div","small",d+"/"+k.l.length+" \u00b7 "+(k.l.length?Math.round(d/k.l.length*100):0)+"%"));
    k.l.forEach((l,li)=>{const r=el("label");r.style.cssText="display:flex;gap:8px;align-items:center;padding:5px 0;font-size:14px;margin:0;color:inherit";const cb=el("input");cb.type="checkbox";cb.checked=!!l.d;cb.disabled=ctx.ro;cb.style.cssText="width:auto;margin:0";cb.onchange=()=>{l.d=cb.checked;save();draw()};
     const sp=el("span",null,l.n);if(l.d)sp.style.textDecoration="line-through";r.append(cb,sp);
     if(!ctx.ro){const x=btn("\u00d7","mini secondary",()=>{k.l.splice(li,1);save();draw()});x.style.marginLeft="auto";x.setAttribute("aria-label",t("y_del"));r.appendChild(x)}c.appendChild(r)});
    if(!ctx.ro){const ln=inp("text",t("y_lesson"),"",false);ln.style.marginTop="6px";ln.onkeydown=e=>{if(e.key==="Enter"&&ln.value.trim()){k.l.push({n:ln.value.trim().slice(0,160),d:false});save();draw()}};c.appendChild(ln)}
    out.appendChild(c)})}
  draw()}};

/* ===== 2. LOJISTIK ===== */
const OST=["new","prep","ship","done","cancel"];
const LOGI={key:"logi",center:"Logistics & Operations",status:"a",ext:".csv",blank:()=>JSON.stringify({inv:[],ord:[]}),
 exportText:c=>{const s=parse(c,{inv:[],ord:[]});return csvOut([["item","qty","min","price"]].concat((s.inv||[]).map(i=>[i.n,i.q,i.m,i.p])).concat([[],["customer","what","amount","status"]]).concat((s.ord||[]).map(o=>[o.c,o.w,o.a,o.s])))},
 render(root,ctx){
  const st=Object.assign({inv:[],ord:[]},parse(ctx.content,{}));let tab="inv",flt="";const save=()=>ctx.update(JSON.stringify(st));
  const tabs=el("div","row");tabs.style.cssText="gap:6px;margin-bottom:10px";const body=el("div");root.append(tabs,body);
  function drawTabs(){tabs.textContent="";[["inv",t("y_stock")],["ord",t("y_orders")]].forEach(([k,l])=>tabs.appendChild(btn(l,"mini "+(tab===k?"":"secondary"),()=>{tab=k;drawTabs();draw()})))}
  function draw(){body.textContent="";tab==="inv"?inv():ord()}
  function inv(){const n=inp("text",t("y_item"),"",ctx.ro),q=inp("number",t("y_qty"),"",ctx.ro),m=inp("number",t("y_min"),"",ctx.ro),p=inp("number",t("y_price"),"",ctx.ro);p.step="0.01";
   addRow(body,[n,q,m,p],()=>{if(!n.value.trim())return;st.inv.push({n:n.value.trim().slice(0,100),q:Math.max(0,parseInt(q.value)||0),m:Math.max(0,parseInt(m.value)||0),p:Math.max(0,parseFloat(p.value)||0)});save();draw()},ctx.ro);
   if(!st.inv.length){body.appendChild(el("div","small",t("y_none")));return}
   const val=st.inv.reduce((a,i)=>a+i.q*i.p,0),low=st.inv.filter(i=>i.q<=i.m).length;const k=card();k.append(el("b",null,t("y_value")+": "+fmtN(val)),el("div","small",t("y_low")+": "+low));body.appendChild(k);
   st.inv.forEach((i,ix)=>{const c=card();const lw=i.q<=i.m;const h=el("div","row between");const nm=el("b",null,i.n);if(lw)nm.style.color="#ffd27a";h.append(nm,el("span","small",fmtN(i.p)+" \u00d7 "+i.q));c.appendChild(h);
    if(lw)c.appendChild(el("div","small","\u26a0 "+t("y_low")+" (\u2264 "+i.m+")"));
    if(!ctx.ro){const r=el("div","row");r.style.cssText="gap:6px;margin-top:6px";[["\u22121",-1],["+1",1],["+10",10]].forEach(([l,d])=>r.appendChild(btn(l,"mini secondary",()=>{i.q=Math.max(0,i.q+d);save();draw()})));r.appendChild(btn(t("y_del"),"mini secondary",()=>{st.inv.splice(ix,1);save();draw()}));c.appendChild(r)}body.appendChild(c)})}
  function ord(){const c=inp("text",t("y_customer"),"",ctx.ro),w=inp("text",t("y_what"),"",ctx.ro),a=inp("number",t("y_amount"),"",ctx.ro);a.step="0.01";
   addRow(body,[c,w,a],()=>{if(!c.value.trim())return;st.ord.push({c:c.value.trim().slice(0,100),w:w.value.trim().slice(0,200),a:Math.max(0,parseFloat(a.value)||0),s:"new"});save();draw()},ctx.ro);
   const cnt={};st.ord.forEach(o=>cnt[o.s]=(cnt[o.s]||0)+1);const f=el("div","row");f.style.cssText="gap:6px;flex-wrap:wrap;margin-bottom:8px";
   [["",t("y_all")+" ("+st.ord.length+")"]].concat(OST.map(x=>[x,t("o_"+x)+" ("+(cnt[x]||0)+")"])).forEach(([v,l])=>f.appendChild(btn(l,"mini "+(flt===v?"":"secondary"),()=>{flt=v;draw()})));body.appendChild(f);
   const L=st.ord.map((o,i)=>[o,i]).filter(([o])=>!flt||o.s===flt);if(!L.length){body.appendChild(el("div","small",t("y_none")));return}
   L.forEach(([o,i])=>{const cd=card();const h=el("div","row between");h.append(el("b",null,o.c),el("span","small",fmtN(o.a)));cd.appendChild(h);if(o.w)cd.appendChild(el("div","small",o.w));
    const r=el("div","row");r.style.cssText="gap:8px;margin-top:6px";const s=sel(OST.map(x=>[x,t("o_"+x)]),o.s,ctx.ro);s.onchange=()=>{o.s=s.value;save();draw()};r.appendChild(s);
    if(!ctx.ro)r.appendChild(btn(t("y_del"),"mini secondary",()=>{st.ord.splice(i,1);save();draw()}));cd.appendChild(r);body.appendChild(cd)})}
  drawTabs();draw()}};

/* ===== 3. RECHÈCH ===== */
const RES={key:"res",center:"Scientific Research Center",status:"a",ext:".txt",blank:()=>JSON.stringify({r:[]}),
 exportText:c=>(parse(c,{r:[]}).r||[]).map(r=>(r.a||"?")+" ("+(r.y||"n.d.")+"). "+r.t+"."+(r.u?" "+r.u:"")+(r.n?"\n   "+r.n:"")).join("\n\n"),
 render(root,ctx){
  const st=Object.assign({r:[]},parse(ctx.content,{}));let q="";const save=()=>ctx.update(JSON.stringify(st));
  const form=el("div"),out=el("div");const ti=inp("text",t("y_rtitle"),"",ctx.ro),au=inp("text",t("y_author"),"",ctx.ro),yr=inp("number",t("y_year"),"",ctx.ro),ur=inp("url",t("y_url"),"",ctx.ro),no=el("textarea");no.placeholder=t("y_rnote");no.disabled=ctx.ro;no.style.minHeight="70px";
  addRow(form,[ti,au,yr,ur,no],()=>{if(!ti.value.trim())return;st.r.push({t:ti.value.trim().slice(0,200),a:au.value.trim().slice(0,120),y:yr.value.slice(0,4),u:safeUrl(ur.value.trim()),n:no.value.trim().slice(0,2000)});ti.value=au.value=yr.value=ur.value=no.value="";save();draw()},ctx.ro);
  const se=inp("search",t("y_search"),"",false);se.oninput=()=>{q=se.value.toLowerCase();draw()};root.append(form,se,out);
  function draw(){out.textContent="";const L=st.r.map((r,i)=>[r,i]).filter(([r])=>!q||(r.t+" "+r.a+" "+r.n).toLowerCase().includes(q));if(!L.length){out.appendChild(el("div","small",t("y_none")));return}
   L.forEach(([r,i])=>{const c=card();c.appendChild(el("b",null,r.t));c.appendChild(el("div","small",(r.a||"?")+" \u00b7 "+(r.y||"n.d.")));
    if(r.u){const a=el("a",null,r.u);a.href=r.u;a.target="_blank";a.rel="noopener noreferrer";a.style.cssText="font-size:12px;word-break:break-all;display:block";c.appendChild(a)}
    if(r.n){const n=el("div",null,r.n);n.style.cssText="font-size:13px;margin-top:4px;white-space:pre-wrap";c.appendChild(n)}
    if(!ctx.ro){const b=btn(t("y_del"),"mini secondary",()=>{st.r.splice(i,1);save();draw()});b.style.marginTop="6px";c.appendChild(b)}out.appendChild(c)})}
  draw()}};

/* ===== 4. DESIGN SVG ===== */
const NS="http://www.w3.org/2000/svg";
function svgStr(s){const w=+s.w||400,h=+s.h||400;let o='<svg xmlns="'+NS+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" fill="'+color(s.bg)+'"/>';
 (s.sh||[]).forEach(e=>{const f=color(e.f);if(e.k==="rect")o+='<rect x="'+(+e.x||0)+'" y="'+(+e.y||0)+'" width="'+(+e.w||0)+'" height="'+(+e.h||0)+'" fill="'+f+'"/>';else if(e.k==="circle")o+='<circle cx="'+(+e.x||0)+'" cy="'+(+e.y||0)+'" r="'+(+e.w||0)+'" fill="'+f+'"/>';else if(e.k==="text")o+='<text x="'+(+e.x||0)+'" y="'+(+e.y||0)+'" font-size="'+(+e.w||24)+'" font-family="Arial,sans-serif" fill="'+f+'">'+xml(e.t||"")+'</text>'});return o+"</svg>"}
const SVG={key:"svg",center:"Design & Creative Center",status:"a",ext:".svg",blank:()=>JSON.stringify({w:400,h:400,bg:"#0b1224",sh:[]}),exportText:c=>svgStr(parse(c,{})),
 render(root,ctx){
  const st=Object.assign({w:400,h:400,bg:"#0b1224",sh:[]},parse(ctx.content,{}));const save=()=>{ctx.update(JSON.stringify(st));prev()};
  const pv=el("div");pv.style.cssText="border:1px solid var(--line);border-radius:12px;padding:8px;margin-bottom:10px;text-align:center;background:#ffffff08";
  function prev(){pv.textContent="";const d=new DOMParser().parseFromString(svgStr(st),"image/svg+xml").documentElement;if(d.nodeName!=="svg")return;const s=document.importNode(d,true);s.setAttribute("style","max-width:100%;height:auto;max-height:42vh");pv.appendChild(s)}
  const top=el("div","row");top.style.cssText="gap:6px;flex-wrap:wrap;margin-bottom:8px;align-items:center";
  const w=inp("number",t("y_w"),st.w,ctx.ro),h=inp("number",t("y_h"),st.h,ctx.ro),bg=inp("color",null,color(st.bg),ctx.ro);[w,h].forEach(x=>x.style.width="86px");bg.style.cssText="margin:0;width:46px;padding:2px";
  w.oninput=()=>{st.w=Math.min(2000,Math.max(16,+w.value||400));save()};h.oninput=()=>{st.h=Math.min(2000,Math.max(16,+h.value||400));save()};bg.oninput=()=>{st.bg=bg.value;save()};
  top.append(el("span","small",t("y_w")),w,el("span","small",t("y_h")),h,el("span","small",t("y_bg")),bg);
  const add=el("div","row");add.style.cssText="gap:6px;margin-bottom:8px";
  if(!ctx.ro)[["rect",t("y_rect"),{k:"rect",x:20,y:20,w:120,h:80,f:"#ffb53d"}],["circle",t("y_circle"),{k:"circle",x:200,y:200,w:60,f:"#5eeaff"}],["text",t("y_text"),{k:"text",x:30,y:60,w:32,f:"#ffffff",t:"Luna X"}]].forEach(([,l,o])=>add.appendChild(btn("+ "+l,"mini",()=>{st.sh.push(Object.assign({},o));save();list()})));
  const ls=el("div");root.append(pv,top,add,ls,el("div","small",t("y_dl")));
  function list(){ls.textContent="";if(!st.sh.length)return;ls.appendChild(el("h4",null,t("y_shapes")));
   st.sh.forEach((e,i)=>{const c=card();const hd=el("div","row between");hd.appendChild(el("b",null,e.k==="rect"?t("y_rect"):e.k==="circle"?t("y_circle"):t("y_text")));if(!ctx.ro)hd.appendChild(btn(t("y_del"),"mini secondary",()=>{st.sh.splice(i,1);save();list()}));c.appendChild(hd);
    const g=el("div");g.style.cssText="display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;margin-top:6px";
    const f=(lab,key,type)=>{const wr=el("div");wr.appendChild(el("div","small",lab));const x=inp(type||"number",null,key==="f"?color(e[key]):e[key],ctx.ro);if(key==="f")x.style.padding="2px";x.oninput=()=>{e[key]=type==="text"||type==="color"?x.value:(+x.value||0);save()};wr.appendChild(x);g.appendChild(wr)};
    f("X","x");f("Y","y");if(e.k==="rect"){f(t("y_w"),"w");f(t("y_h"),"h")}else f(e.k==="circle"?"R":t("y_size"),"w");f(t("y_color"),"f","color");if(e.k==="text")f(t("y_text"),"t","text");c.appendChild(g);ls.appendChild(c)})}
  prev();list()}};

[EDU,LOGI,RES,SVG].forEach(d=>{if(window.ESP)ESP.registerTool(d)});
})();
