/* LUNAX X-CORE : ZOUTI NOUVO nan Espas (V25). Mande SQL 16. Tout kalkil fèt nan navigatè a; done yo sove nan espas la. */
(function(){
"use strict";
const D={ // [fr, ht, en, es, pt]
 t_data:["Données","Done","Data","Datos","Dados"],t_budget:["Budget","Bidjè","Budget","Presupuesto","Orçamento"],t_crm:["Clients","Kliyan","Clients","Clientes","Clientes"],t_logs:["Logs","Jounal","Logs","Registros","Logs"],t_cal:["Calendrier","Kalandriye","Calendar","Calendario","Calendário"],t_api:["API","API","API","API","API"],
 x_add:["Ajouter","Ajoute","Add","Añadir","Adicionar"],x_del:["Supprimer","Efase","Delete","Eliminar","Excluir"],x_date:["Date","Dat","Date","Fecha","Data"],x_desc:["Description","Deskripsyon","Description","Descripción","Descrição"],x_cat:["Catégorie","Kategori","Category","Categoría","Categoria"],
 x_amount:["Montant","Montan","Amount","Monto","Valor"],x_in:["Revenu","Antre","Income","Ingreso","Receita"],x_out:["Dépense","Depans","Expense","Gasto","Despesa"],x_balance:["Solde","Balans","Balance","Saldo","Saldo"],x_total_in:["Revenus","Antre yo","Income","Ingresos","Receitas"],x_total_out:["Dépenses","Depans yo","Expenses","Gastos","Despesas"],
 x_bycat:["Par catégorie","Pa kategori","By category","Por categoría","Por categoria"],x_none:["Aucune donnée.","Pa gen done.","No data.","Sin datos.","Sem dados."],x_note:["Outil de suivi personnel, pas un service bancaire.","Zouti swivi pèsonèl, pa sèvis bankè.","Personal tracking tool, not a banking service.","Herramienta de seguimiento personal, no un servicio bancario.","Ferramenta de acompanhamento pessoal, não um serviço bancário."],
 x_csv_ph:["Collez vos données CSV ici (première ligne = en-têtes)","Kole done CSV ou isit la (premye liy = tit kolòn)","Paste your CSV data here (first row = headers)","Pega tus datos CSV aquí (primera fila = encabezados)","Cole seus dados CSV aqui (primeira linha = cabeçalhos)"],x_import:["Importer un fichier","Enpòte yon fichye","Import a file","Importar un archivo","Importar um arquivo"],
 x_rows:["lignes","liy","rows","filas","linhas"],x_cols:["colonnes","kolòn","columns","columnas","colunas"],x_label_col:["Colonne des libellés","Kolòn etikèt","Label column","Columna de etiquetas","Coluna de rótulos"],x_value_col:["Colonne des valeurs (somme)","Kolòn valè (adisyon)","Value column (sum)","Columna de valores (suma)","Coluna de valores (soma)"],x_count:["Nombre","Kantite","Count","Cantidad","Quantidade"],
 x_stats:["Statistiques par colonne","Estatistik pa kolòn","Column statistics","Estadísticas por columna","Estatísticas por coluna"],x_chart:["Graphique","Grafik","Chart","Gráfico","Gráfico"],x_preview:["Aperçu (50 premières lignes)","Apèsi (50 premye liy)","Preview (first 50 rows)","Vista previa (primeras 50 filas)","Prévia (primeiras 50 linhas)"],
 x_name:["Nom","Non","Name","Nombre","Nome"],x_contact:["Contact (e-mail/téléphone)","Kontak (imèl/telefòn)","Contact (email/phone)","Contacto (correo/teléfono)","Contato (e-mail/telefone)"],x_company:["Entreprise","Konpayi","Company","Empresa","Empresa"],x_status:["Statut","Estati","Status","Estado","Status"],x_notes:["Notes","Nòt","Notes","Notas","Notas"],
 c_lead:["Prospect","Pwospè","Lead","Prospecto","Lead"],c_contacted:["Contacté","Kontakte","Contacted","Contactado","Contatado"],c_negotiation:["Négociation","Negosyasyon","Negotiation","Negociación","Negociação"],c_won:["Gagné","Genyen","Won","Ganado","Ganho"],c_lost:["Perdu","Pèdi","Lost","Perdido","Perdido"],x_all:["Tous","Tout","All","Todos","Todos"],
 x_logs_ph:["Collez vos journaux (logs) ici. Analysez seulement vos propres systèmes ou ceux que vous êtes autorisé à auditer.","Kole jounal (logs) ou yo isit la. Analize sèlman sistèm pa w oswa sa ou gen otorizasyon pou odite.","Paste your logs here. Only analyze your own systems or ones you're authorized to audit.","Pega tus registros aquí. Analiza solo tus propios sistemas o los que estés autorizado a auditar.","Cole seus logs aqui. Analise apenas seus próprios sistemas ou aqueles que você está autorizado a auditar."],
 x_analyze:["Analyser","Analize","Analyze","Analizar","Analisar"],x_lines:["Lignes","Liy","Lines","Líneas","Linhas"],x_levels:["Niveaux","Nivo","Levels","Niveles","Níveis"],x_top_msgs:["Messages les plus fréquents","Mesaj ki repete plis","Most frequent messages","Mensajes más frecuentes","Mensagens mais frequentes"],x_top_ips:["Adresses IP les plus actives","IP ki pi aktif","Most active IPs","IPs más activas","IPs mais ativos"],x_http:["Codes HTTP","Kòd HTTP","HTTP codes","Códigos HTTP","Códigos HTTP"],
 x_alerts:["Alertes","Alèt","Alerts","Alertas","Alertas"],x_no_alerts:["Aucun signal suspect trouvé.","Pa jwenn okenn siy sispèk.","No suspicious signals found.","No se encontraron señales sospechosas.","Nenhum sinal suspeito encontrado."],
 x_a_fail:["Échecs de connexion répétés depuis","Anpil echèk koneksyon soti nan","Repeated login failures from","Fallos de inicio de sesión repetidos desde","Falhas de login repetidas de"],x_a_inj:["Motifs d'injection SQL/XSS détectés :","Mòd ensèsyon SQL/XSS detekte:","SQL/XSS injection patterns detected:","Patrones de inyección SQL/XSS detectados:","Padrões de injeção SQL/XSS detectados:"],x_a_err:["Beaucoup d'erreurs :","Anpil erè:","Many errors:","Muchos errores:","Muitos erros:"],
 x_post:["Publication","Piblikasyon","Post","Publicación","Publicação"],x_platform:["Plateforme","Platfòm","Platform","Plataforma","Plataforma"],x_title:["Titre","Tit","Title","Título","Título"],s_idea:["Idée","Lide","Idea","Idea","Ideia"],s_draft:["Brouillon","Bwouyon","Draft","Borrador","Rascunho"],s_scheduled:["Programmé","Pwograme","Scheduled","Programado","Agendado"],s_published:["Publié","Pibliye","Published","Publicado","Publicado"],
 x_method:["Méthode","Metòd","Method","Método","Método"],x_url:["URL","URL","URL","URL","URL"],x_headers:["En-têtes (un par ligne : Nom: valeur)","Header (youn pa liy: Non: valè)","Headers (one per line: Name: value)","Encabezados (uno por línea: Nombre: valor)","Cabeçalhos (um por linha: Nome: valor)"],x_body:["Corps de la requête","Kò demann lan","Request body","Cuerpo de la solicitud","Corpo da requisição"],x_send:["Envoyer la requête","Voye demann lan","Send request","Enviar solicitud","Enviar requisição"],
 x_resp:["Réponse","Repons","Response","Respuesta","Resposta"],x_cors:["Le navigateur bloque certaines API (CORS). Si « Failed to fetch », l'API n'autorise pas ce site.","Navigatè a bloke kèk API (CORS). Si w wè « Failed to fetch », API a pa otorize sit sa a.","The browser blocks some APIs (CORS). If you see “Failed to fetch”, the API doesn't allow this site.","El navegador bloquea algunas API (CORS). Si ves «Failed to fetch», la API no permite este sitio.","O navegador bloqueia algumas APIs (CORS). Se aparecer “Failed to fetch”, a API não permite este site."],x_time:["Temps","Tan","Time","Tiempo","Tempo"],x_https:["Seules les URL https:// sont permises.","Sèlman URL https:// yo pèmèt.","Only https:// URLs are allowed.","Solo se permiten URL https://.","Só URLs https:// são permitidas."]
};
if(window.LX&&LX.extend)LX.extend(D);
const t=k=>window.LX?window.LX.T(k):k;
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function btn(label,cls,fn){const b=el("button","btn "+(cls||""),label);b.type="button";if(fn)b.onclick=fn;return b}
function parse(c,fb){try{const v=JSON.parse(c);return v&&typeof v==="object"?v:fb}catch(e){return fb}}
function inp(type,ph,val,ro){const i=el("input");i.type=type;if(ph)i.placeholder=ph;if(val!=null)i.value=val;i.disabled=!!ro;i.style.margin="0";return i}
function sel(opts,val,ro){const s=el("select");opts.forEach(([v,l])=>{const o=el("option",null,l);o.value=v;s.appendChild(o)});s.value=val;s.disabled=!!ro;s.style.cssText="margin:0;width:auto";return s}
function bars(items,fmt){ // items: [[label,value]]
 const box=el("div");const mx=Math.max(1,...items.map(x=>Math.abs(x[1])));
 items.forEach(([l,v],i)=>{const r=el("div");r.style.cssText="display:flex;align-items:center;gap:8px;margin:5px 0;font-size:12px";
  const lb=el("span",null,l);lb.style.cssText="width:96px;flex:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap";
  const w=el("div");w.style.cssText="flex:1;background:#ffffff10;border-radius:6px;height:16px;overflow:hidden";
  const f=el("div");f.style.cssText="height:100%;border-radius:6px;width:"+Math.max(2,Math.abs(v)/mx*100)+"%;background:"+["#5eeaff","#ffb53d","#69f59f","#c7a1ff","#ff8aa0","#8ab4ff","#ffe27a","#6ff2dc"][i%8];
  w.appendChild(f);const vl=el("span",null,fmt?fmt(v):String(v));vl.style.cssText="width:70px;text-align:right;flex:none";r.append(lb,w,vl);box.appendChild(r)});
 return box}
const fmtN=n=>Math.abs(n)>=1000?n.toLocaleString(undefined,{maximumFractionDigits:2}):String(Math.round(n*100)/100);
function csvParse(txt){
 const rows=[];let row=[],f="",q=false;const sep=(txt.split("\n")[0].split(";").length>txt.split("\n")[0].split(",").length)?";":",";
 for(let i=0;i<txt.length;i++){const c=txt[i];
  if(q){if(c==='"'){if(txt[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
  else if(c==='"')q=true;else if(c===sep){row.push(f);f=""}else if(c==="\n"||c==="\r"){if(c==="\r"&&txt[i+1]==="\n")i++;row.push(f);f="";if(row.some(x=>x!==""))rows.push(row);row=[]}else f+=c}
 row.push(f);if(row.some(x=>x!==""))rows.push(row);return rows}
function csvOut(rows){return rows.map(r=>r.map(x=>{x=String(x==null?"":x);return /[",\n;]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x}).join(",")).join("\n")}
function addRow(box,fields,onAdd,ro){
 if(ro)return;const w=el("div");w.style.cssText="display:flex;flex-direction:column;gap:6px;margin-bottom:10px";fields.forEach(f=>w.appendChild(f.el));
 w.appendChild(btn("+ "+t("x_add"),"",()=>onAdd()));box.appendChild(w)}

/* ===== 1. DATA STUDIO ===== */
const DATA={key:"data",center:"Data Science & Analytics",status:"a",ext:".csv",blank:()=>JSON.stringify({csv:"",lc:0,vc:-1}),
 exportText:c=>parse(c,{csv:""}).csv||"",
 render(root,ctx){
  const st=Object.assign({csv:"",lc:0,vc:-1},parse(ctx.content,{}));
  const ta=el("textarea");ta.placeholder=t("x_csv_ph");ta.value=st.csv;ta.disabled=ctx.ro;ta.style.cssText="min-height:120px;font-family:ui-monospace,monospace;font-size:12px;white-space:pre";
  const out=el("div");const row=el("div","row");row.style.cssText="gap:8px;margin:6px 0";
  const save=()=>ctx.update(JSON.stringify(st));
  if(!ctx.ro){const im=btn(t("x_import"),"secondary mini",()=>{const i=el("input");i.type="file";i.accept=".csv,.tsv,.txt,text/csv";i.onchange=async()=>{const f=i.files[0];if(!f||f.size>1024*1024)return;ta.value=await f.text();st.csv=ta.value;save();draw()};i.click()});row.appendChild(im)}
  ta.oninput=()=>{st.csv=ta.value;save();draw()};
  root.append(ta,row,out);
  function draw(){
   out.textContent="";const rows=csvParse(st.csv);if(rows.length<2){out.appendChild(el("div","small",t("x_none")));return}
   const H=rows[0],B=rows.slice(1);out.appendChild(el("div","small",B.length+" "+t("x_rows")+" \u00b7 "+H.length+" "+t("x_cols")));
   const num=H.map((_,i)=>B.every(r=>r[i]===""||r[i]===undefined||!isNaN(parseFloat(String(r[i]).replace(",","."))))&&B.some(r=>r[i]!==""&&r[i]!==undefined));
   const stats=el("div");stats.appendChild(el("h4",null,t("x_stats")));
   H.forEach((h,i)=>{const vals=B.map(r=>r[i]).filter(v=>v!==""&&v!==undefined);const line=el("div","small");
    if(num[i]){const n=vals.map(v=>parseFloat(String(v).replace(",",".")));const sum=n.reduce((a,b)=>a+b,0);line.textContent=h+": n="+n.length+" \u00b7 min "+fmtN(Math.min(...n))+" \u00b7 max "+fmtN(Math.max(...n))+" \u00b7 "+(t("x_total_in")==="x"?"":"\u03a3 ")+fmtN(sum)+" \u00b7 \u00f8 "+fmtN(sum/n.length)}
    else line.textContent=h+": n="+vals.length+" \u00b7 "+new Set(vals).size+" uniq";stats.appendChild(line)});out.appendChild(stats);
   const ctl=el("div","row");ctl.style.cssText="gap:8px;margin:10px 0;flex-wrap:wrap";
   const lc=sel(H.map((h,i)=>[i,h]),Math.min(st.lc,H.length-1),ctx.ro);const vopts=[[-1,t("x_count")]].concat(H.map((h,i)=>[i,h]).filter(([i])=>num[i]));const vc=sel(vopts,vopts.some(o=>+o[0]===st.vc)?st.vc:-1,ctx.ro);
   lc.onchange=()=>{st.lc=+lc.value;save();draw()};vc.onchange=()=>{st.vc=+vc.value;save();draw()};
   ctl.append(el("span","small",t("x_label_col")),lc,el("span","small",t("x_value_col")),vc);out.appendChild(el("h4",null,t("x_chart")));out.appendChild(ctl);
   const agg={};const li=Math.min(st.lc,H.length-1),vi=vopts.some(o=>+o[0]===st.vc)?st.vc:-1;
   B.forEach(r=>{const k=r[li]===""||r[li]==null?"-":r[li];const v=vi<0?1:parseFloat(String(r[vi]).replace(",","."))||0;agg[k]=(agg[k]||0)+v});
   const items=Object.entries(agg).sort((a,b)=>b[1]-a[1]).slice(0,12);out.appendChild(bars(items,fmtN));
   const pv=el("div");pv.appendChild(el("h4",null,t("x_preview")));const tw=el("div");tw.style.cssText="overflow:auto;max-height:260px";const tb=el("table");tb.style.cssText="border-collapse:collapse;font-size:12px;width:100%";
   const th=el("tr");H.forEach(h=>{const c=el("th",null,h);c.style.cssText="text-align:left;padding:4px 8px;border-bottom:1px solid var(--line);position:sticky;top:0;background:#0b1224";th.appendChild(c)});tb.appendChild(th);
   B.slice(0,50).forEach(r=>{const tr=el("tr");H.forEach((_,i)=>{const c=el("td",null,r[i]==null?"":r[i]);c.style.cssText="padding:4px 8px;border-bottom:1px solid #ffffff10;white-space:nowrap";tr.appendChild(c)});tb.appendChild(tr)});
   tw.appendChild(tb);pv.appendChild(tw);out.appendChild(pv)}
  draw()}};

/* ===== 2. BUDGET ===== */
const BUDGET={key:"budget",center:"Finance & Accounting Tools",status:"a",ext:".csv",blank:()=>JSON.stringify({rows:[]}),
 exportText:c=>csvOut([["date","type","category","description","amount"]].concat((parse(c,{rows:[]}).rows||[]).map(r=>[r.d,r.type,r.cat,r.desc,r.amt]))),
 render(root,ctx){
  const st=Object.assign({rows:[]},parse(ctx.content,{}));root.appendChild(el("div","small",t("x_note")));
  const form=el("div"),out=el("div");root.append(form,out);
  const d=inp("date",null,new Date().toISOString().slice(0,10),ctx.ro),ty=sel([["in",t("x_in")],["out",t("x_out")]],"out",ctx.ro),ca=inp("text",t("x_cat"),"",ctx.ro),de=inp("text",t("x_desc"),"",ctx.ro),am=inp("number",t("x_amount"),"",ctx.ro);am.step="0.01";am.min="0";
  addRow(form,[{el:d},{el:ty},{el:ca},{el:de},{el:am}],()=>{const a=parseFloat(am.value);if(!(a>0))return;st.rows.push({d:d.value,type:ty.value,cat:ca.value.trim()||"-",desc:de.value.trim(),amt:Math.round(a*100)/100});am.value="";de.value="";ctx.update(JSON.stringify(st));draw()},ctx.ro);
  function draw(){
   out.textContent="";if(!st.rows.length){out.appendChild(el("div","small",t("x_none")));return}
   const tin=st.rows.filter(r=>r.type==="in").reduce((a,r)=>a+r.amt,0),tout=st.rows.filter(r=>r.type==="out").reduce((a,r)=>a+r.amt,0);
   const k=el("div");k.style.cssText="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:8px 0";
   [[t("x_total_in"),tin,"#69f59f"],[t("x_total_out"),tout,"#ff8aa0"],[t("x_balance"),tin-tout,tin-tout>=0?"#5eeaff":"#ff7a7a"]].forEach(([l,v,c])=>{const b=el("div","glass");b.style.cssText="padding:8px;text-align:center";b.append(el("div","small",l),el("b",null,fmtN(v)));b.lastChild.style.color=c;k.appendChild(b)});out.appendChild(k);
   const cat={};st.rows.filter(r=>r.type==="out").forEach(r=>cat[r.cat]=(cat[r.cat]||0)+r.amt);
   if(Object.keys(cat).length){out.appendChild(el("h4",null,t("x_out")+" \u00b7 "+t("x_bycat")));out.appendChild(bars(Object.entries(cat).sort((a,b)=>b[1]-a[1]).slice(0,10),fmtN))}
   st.rows.slice().reverse().slice(0,100).forEach(r=>{const i=st.rows.indexOf(r);const line=el("div","small");line.style.cssText="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid #ffffff10";
    const l=el("span",null,r.d+" \u00b7 "+r.cat+(r.desc?" \u00b7 "+r.desc:""));const rt=el("span");const a=el("b",null,(r.type==="in"?"+":"-")+fmtN(r.amt));a.style.color=r.type==="in"?"#69f59f":"#ff8aa0";rt.appendChild(a);
    if(!ctx.ro){const x=btn("\u00d7","mini secondary",()=>{st.rows.splice(i,1);ctx.update(JSON.stringify(st));draw()});x.style.marginLeft="6px";x.setAttribute("aria-label",t("x_del"));rt.appendChild(x)}line.append(l,rt);out.appendChild(line)})}
  draw()}};

/* ===== 3. CRM ===== */
const CST=["lead","contacted","negotiation","won","lost"];
const CRM={key:"crm",center:"Business & Management (CRM)",status:"a",ext:".csv",blank:()=>JSON.stringify({c:[]}),
 exportText:c=>csvOut([["name","contact","company","status","notes"]].concat((parse(c,{c:[]}).c||[]).map(r=>[r.n,r.k,r.co,r.s,r.no]))),
 render(root,ctx){
  const st=Object.assign({c:[]},parse(ctx.content,{}));let flt="";
  const form=el("div"),out=el("div");root.append(form,out);
  const n=inp("text",t("x_name"),"",ctx.ro),k=inp("text",t("x_contact"),"",ctx.ro),co=inp("text",t("x_company"),"",ctx.ro),s=sel(CST.map(x=>[x,t("c_"+x)]),"lead",ctx.ro),no=inp("text",t("x_notes"),"",ctx.ro);
  addRow(form,[{el:n},{el:k},{el:co},{el:s},{el:no}],()=>{if(!n.value.trim())return;st.c.push({n:n.value.trim(),k:k.value.trim(),co:co.value.trim(),s:s.value,no:no.value.trim()});n.value=k.value=co.value=no.value="";ctx.update(JSON.stringify(st));draw()},ctx.ro);
  function draw(){
   out.textContent="";const cnt={};st.c.forEach(c=>cnt[c.s]=(cnt[c.s]||0)+1);
   const tabs=el("div","row");tabs.style.cssText="gap:6px;flex-wrap:wrap;margin-bottom:8px";
   [["",t("x_all")+" ("+st.c.length+")"]].concat(CST.map(x=>[x,t("c_"+x)+" ("+(cnt[x]||0)+")"])).forEach(([v,l])=>{const b=btn(l,"mini "+(flt===v?"":"secondary"),()=>{flt=v;draw()});tabs.appendChild(b)});out.appendChild(tabs);
   const L=st.c.map((c,i)=>[c,i]).filter(([c])=>!flt||c.s===flt);if(!L.length){out.appendChild(el("div","small",t("x_none")));return}
   L.forEach(([c,i])=>{const card=el("div","glass");card.style.cssText="padding:10px;margin-bottom:8px";const top=el("div","row between");top.append(el("b",null,c.n),el("span","small",c.co||""));card.appendChild(top);
    if(c.k)card.appendChild(el("div","small",c.k));if(c.no)card.appendChild(el("div","small",c.no));
    const r=el("div","row");r.style.cssText="gap:8px;margin-top:6px";const ss=sel(CST.map(x=>[x,t("c_"+x)]),c.s,ctx.ro);ss.onchange=()=>{c.s=ss.value;ctx.update(JSON.stringify(st));draw()};r.appendChild(ss);
    if(!ctx.ro)r.appendChild(btn(t("x_del"),"mini secondary",()=>{st.c.splice(i,1);ctx.update(JSON.stringify(st));draw()}));card.appendChild(r);out.appendChild(card)})}
  draw()}};

/* ===== 4. LOG ANALYZER (defansif) ===== */
const LOGS={key:"logs",center:"Cybersecurity Center",status:"d",ext:".txt",blank:()=>JSON.stringify({text:""}),exportText:c=>parse(c,{text:""}).text||"",
 render(root,ctx){
  const st=Object.assign({text:""},parse(ctx.content,{}));
  const ta=el("textarea");ta.placeholder=t("x_logs_ph");ta.value=st.text;ta.disabled=ctx.ro;ta.style.cssText="min-height:140px;font-family:ui-monospace,monospace;font-size:12px;white-space:pre";
  const out=el("div");ta.oninput=()=>{st.text=ta.value;ctx.update(JSON.stringify(st))};
  root.append(ta,btn(t("x_analyze"),"",()=>analyze()),out);
  function analyze(){
   out.textContent="";const lines=st.text.split("\n").filter(l=>l.trim());if(!lines.length){out.appendChild(el("div","small",t("x_none")));return}
   const lv={},msgs={},ips={},http={},fail={},al=[];let inj=0;const IP=/\b(\d{1,3}(?:\.\d{1,3}){3})\b/,ST=/\s(?:"[^"]*"\s)?([1-5]\d\d)\s/,INJ=/('|%27)\s*(or|and)\s+\d|union\s+select|<script|%3Cscript|\.\.\/\.\.\/|;\s*drop\s+table|sleep\(\d+\)/i;
   lines.forEach(l=>{const m=l.match(/\b(ERROR|WARN(?:ING)?|INFO|DEBUG|FATAL|CRITICAL)\b/i);if(m){const k=m[1].toUpperCase().replace("WARNING","WARN");lv[k]=(lv[k]||0)+1}
    const ip=(l.match(IP)||[])[1];if(ip){ips[ip]=(ips[ip]||0)+1}const hs=(l.match(ST)||[])[1];if(hs)http[hs]=(http[hs]||0)+1;
    const norm=l.replace(/\d{4}-\d\d-\d\d[T ]\d\d:\d\d:\d\d(\.\d+)?Z?/g,"").replace(/\b\d+\b/g,"#").trim().slice(0,90);msgs[norm]=(msgs[norm]||0)+1;
    if(/fail|denied|invalid|unauthorized|401|403/i.test(l)&&ip)fail[ip]=(fail[ip]||0)+1;if(INJ.test(l))inj++});
   out.appendChild(el("div","small",t("x_lines")+": "+lines.length));
   const sec=(title,obj,n)=>{const e=Object.entries(obj).sort((a,b)=>b[1]-a[1]).slice(0,n||8);if(!e.length)return;out.appendChild(el("h4",null,title));out.appendChild(bars(e))};
   sec(t("x_levels"),lv);sec(t("x_http"),http);sec(t("x_top_ips"),ips);sec(t("x_top_msgs"),Object.fromEntries(Object.entries(msgs).filter(([,v])=>v>1)),6);
   Object.entries(fail).filter(([,v])=>v>=5).sort((a,b)=>b[1]-a[1]).forEach(([ip,v])=>al.push(t("x_a_fail")+" "+ip+" ("+v+")"));if(inj)al.push(t("x_a_inj")+" "+inj);if((lv.ERROR||0)+(lv.FATAL||0)>=Math.max(5,lines.length*.2))al.push(t("x_a_err")+((lv.ERROR||0)+(lv.FATAL||0)));
   out.appendChild(el("h4",null,t("x_alerts")));if(!al.length)out.appendChild(el("div","small",t("x_no_alerts")));al.forEach(a=>{const d=el("div","small",a);d.style.cssText="color:#ffd27a;padding:4px 0";out.appendChild(d)})}}};

/* ===== 5. KALANDRIYE KONTNI ===== */
const PST=["idea","draft","scheduled","published"];
const CAL={key:"cal",center:"Marketing & Communication",status:"a",ext:".csv",blank:()=>JSON.stringify({p:[]}),
 exportText:c=>csvOut([["date","platform","title","status"]].concat((parse(c,{p:[]}).p||[]).map(r=>[r.d,r.pl,r.ti,r.s]))),
 render(root,ctx){
  const st=Object.assign({p:[]},parse(ctx.content,{}));const form=el("div"),out=el("div");root.append(form,out);
  const d=inp("date",null,new Date().toISOString().slice(0,10),ctx.ro),pl=inp("text",t("x_platform"),"",ctx.ro),ti=inp("text",t("x_title"),"",ctx.ro),s=sel(PST.map(x=>[x,t("s_"+x)]),"idea",ctx.ro);
  addRow(form,[{el:d},{el:pl},{el:ti},{el:s}],()=>{if(!ti.value.trim())return;st.p.push({d:d.value,pl:pl.value.trim(),ti:ti.value.trim(),s:s.value});ti.value="";ctx.update(JSON.stringify(st));draw()},ctx.ro);
  function draw(){
   out.textContent="";if(!st.p.length){out.appendChild(el("div","small",t("x_none")));return}
   const cnt={};st.p.forEach(p=>cnt[p.s]=(cnt[p.s]||0)+1);out.appendChild(bars(PST.map(x=>[t("s_"+x),cnt[x]||0])));
   const byDay={};st.p.forEach((p,i)=>{(byDay[p.d||"-"]=byDay[p.d||"-"]||[]).push([p,i])});
   Object.keys(byDay).sort().forEach(day=>{out.appendChild(el("h4",null,day));byDay[day].forEach(([p,i])=>{const r=el("div","glass");r.style.cssText="padding:8px;margin-bottom:6px;display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap";
    const l=el("div");l.append(el("b",null,p.ti),el("div","small",p.pl||""));const rt=el("div","row");rt.style.gap="6px";const ss=sel(PST.map(x=>[x,t("s_"+x)]),p.s,ctx.ro);ss.onchange=()=>{p.s=ss.value;ctx.update(JSON.stringify(st));draw()};rt.appendChild(ss);
    if(!ctx.ro)rt.appendChild(btn("\u00d7","mini secondary",()=>{st.p.splice(i,1);ctx.update(JSON.stringify(st));draw()}));r.append(l,rt);out.appendChild(r)})})}
  draw()}};

/* ===== 6. API TESTER ===== */
const API={key:"api",center:"Testing & Quality Center",status:"d",ext:".json",blank:()=>JSON.stringify({m:"GET",u:"https://",h:"",b:""}),
 render(root,ctx){
  const st=Object.assign({m:"GET",u:"https://",h:"",b:""},parse(ctx.content,{}));const sv=()=>ctx.update(JSON.stringify(st));
  const m=sel(["GET","POST","PUT","PATCH","DELETE","HEAD"].map(x=>[x,x]),st.m,ctx.ro),u=inp("url",t("x_url"),st.u,ctx.ro),h=el("textarea");h.placeholder=t("x_headers");h.value=st.h;h.disabled=ctx.ro;h.style.cssText="min-height:60px;font-family:ui-monospace,monospace;font-size:12px";
  const b=el("textarea");b.placeholder=t("x_body");b.value=st.b;b.disabled=ctx.ro;b.style.cssText="min-height:70px;font-family:ui-monospace,monospace;font-size:12px";
  m.onchange=()=>{st.m=m.value;sv()};u.oninput=()=>{st.u=u.value;sv()};h.oninput=()=>{st.h=h.value;sv()};b.oninput=()=>{st.b=b.value;sv()};
  const out=el("pre");out.style.cssText="white-space:pre-wrap;word-break:break-word;background:#ffffff0c;border-radius:10px;padding:10px;max-height:44vh;overflow:auto;font-size:12px;margin-top:10px";
  const go=btn(t("x_send"),"",async()=>{
   let url;try{url=new URL(st.u)}catch(e){out.textContent=t("x_https");return}if(url.protocol!=="https:"){out.textContent=t("x_https");return}
   const hd={};st.h.split("\n").forEach(l=>{const i=l.indexOf(":");if(i>0)hd[l.slice(0,i).trim()]=l.slice(i+1).trim()});
   out.textContent="...";const t0=performance.now();
   try{const r=await fetch(url.href,{method:st.m,headers:hd,body:["GET","HEAD"].includes(st.m)?undefined:st.b||undefined,credentials:"omit",referrerPolicy:"no-referrer"});const tx=await r.text();
    out.textContent=r.status+" "+r.statusText+" \u00b7 "+t("x_time")+": "+Math.round(performance.now()-t0)+" ms\n"+[...r.headers.entries()].slice(0,15).map(x=>x[0]+": "+x[1]).join("\n")+"\n\n"+tx.slice(0,20000)}
   catch(e){out.textContent=String(e.message||e)}});
  root.append(el("div","small",t("x_cors")),m,u,h,b,go,out)}};

[DATA,BUDGET,CRM,LOGS,CAL,API].forEach(d=>{if(window.ESP)ESP.registerTool(d)});
})();
