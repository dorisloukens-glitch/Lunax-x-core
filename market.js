/* LUNAX X-CORE : MARKETPLACE (MÒD TEST: lajan fiktif). Mande SQL 15 (2 fichye). */
(function(){
"use strict";
const D={ // [fr, ht, en, es, pt]
 mk_tab_space:["Espace","Espas","Workspace","Espacio","Espaço"],mk_tab_market:["Marché","Mache","Market","Mercado","Mercado"],
 mk_test:["MODE TEST : aucun argent réel. Les achats sont fictifs.","MÒD TEST : pa gen vrè lajan. Achte yo se fiktif.","TEST MODE: no real money. Purchases are simulated.","MODO PRUEBA: sin dinero real. Las compras son simuladas.","MODO TESTE: sem dinheiro real. As compras são simuladas."],
 mk_catalog:["Catalogue","Katalòg","Catalog","Catálogo","Catálogo"],mk_library:["Mes achats","Achte mwen","My purchases","Mis compras","Minhas compras"],mk_store:["Ma boutique","Boutik mwen","My store","Mi tienda","Minha loja"],
 mk_search:["Rechercher un produit...","Chèche yon pwodui...","Search products...","Buscar productos...","Buscar produtos..."],mk_all:["Toutes catégories","Tout kategori","All categories","Todas las categorías","Todas as categorias"],
 mk_by:["par","pa","by","por","por"],mk_free:["Gratuit","Gratis","Free","Gratis","Grátis"],mk_buy:["Acheter (TEST)","Achte (TEST)","Buy (TEST)","Comprar (PRUEBA)","Comprar (TESTE)"],
 mk_bought:["Achat TEST effectué.","Achte TEST fèt.","TEST purchase done.","Compra de PRUEBA hecha.","Compra de TESTE feita."],mk_confirm_buy:["Confirmer cet achat fictif ?","Konfime achte fiktif sa a?","Confirm this simulated purchase?","¿Confirmar esta compra simulada?","Confirmar esta compra simulada?"],
 mk_license:["Licence","Lisans","License","Licencia","Licença"],mk_desc:["Description","Deskripsyon","Description","Descripción","Descrição"],mk_cat:["Catégorie","Kategori","Category","Categoría","Categoria"],
 mk_price:["Prix en USD (test)","Pri an USD (tès)","Price in USD (test)","Precio en USD (prueba)","Preço em USD (teste)"],mk_content:["Contenu livré après achat (texte, lien, code...)","Kontni yo livre apre achte (tèks, lyen, kòd...)","Content delivered after purchase (text, link, code...)","Contenido entregado tras la compra (texto, enlace, código...)","Conteúdo entregue após a compra (texto, link, código...)"],
 mk_publish:["Publier","Pibliye","Publish","Publicar","Publicar"],mk_draft:["Brouillon","Bwouyon","Draft","Borrador","Rascunho"],mk_new:["+ Produit","+ Pwodui","+ Product","+ Producto","+ Produto"],
 mk_open:["Ouvrir le contenu","Louvri kontni an","Open content","Abrir contenido","Abrir conteúdo"],mk_refund:["Demander un remboursement","Mande ranbousman","Request refund","Pedir reembolso","Pedir reembolso"],
 mk_approve:["Approuver le remboursement","Apwouve ranbousman","Approve refund","Aprobar reembolso","Aprovar reembolso"],mk_dispute:["Ouvrir un litige","Louvri yon dispit","Open a dispute","Abrir una disputa","Abrir uma disputa"],
 mk_review:["Donner un avis","Bay yon avi","Leave a review","Dejar una reseña","Deixar uma avaliação"],mk_reviews:["Avis vérifiés","Avi verifye","Verified reviews","Reseñas verificadas","Avaliações verificadas"],
 mk_rating:["Note (1 à 5)","Nòt (1 rive 5)","Rating (1 to 5)","Puntuación (1 a 5)","Nota (1 a 5)"],mk_comment:["Commentaire","Kòmantè","Comment","Comentario","Comentário"],
 mk_report:["Signaler","Siyale","Report","Reportar","Denunciar"],mk_reason:["Raison du signalement","Rezon siyalman an","Reason for report","Motivo del reporte","Motivo da denúncia"],mk_reported:["Signalement envoyé.","Siyalman voye.","Report sent.","Reporte enviado.","Denúncia enviada."],
 mk_remove:["Retirer","Retire","Remove","Quitar","Remover"],mk_edit:["Modifier","Modifye","Edit","Editar","Editar"],mk_sales:["Ventes","Vant","Sales","Ventas","Vendas"],mk_myprod:["Mes produits","Pwodui mwen","My products","Mis productos","Meus produtos"],
 mk_none:["Rien pour le moment.","Anyen pou kounye a.","Nothing yet.","Nada por ahora.","Nada por enquanto."],mk_saved:["Produit enregistré.","Pwodui sove.","Product saved.","Producto guardado.","Produto salvo."],
 mk_bad:["Titre (2+ caractères) et prix valide requis.","Tit (2+ karaktè) ak yon pri valid obligatwa.","Title (2+ characters) and a valid price required.","Se requiere título (2+ caracteres) y un precio válido.","Título (2+ caracteres) e preço válido obrigatórios."],
 mk_copy:["Copier","Kopye","Copy","Copiar","Copiar"],mk_dl:["Télécharger","Telechaje","Download","Descargar","Baixar"],mk_fee:["Frais plateforme (test)","Frè platfòm (tès)","Platform fee (test)","Comisión de plataforma (prueba)","Taxa da plataforma (teste)"],
 mk_PENDING:["En attente","An atant","Pending","Pendiente","Pendente"],mk_PAYMENT_PROCESSING:["Paiement en cours","Peman an kous","Processing payment","Procesando pago","Processando pagamento"],mk_PAID:["Payé","Peye","Paid","Pagado","Pago"],
 mk_FULFILLED:["Livré","Livre","Delivered","Entregado","Entregue"],mk_CANCELLED:["Annulé","Anile","Cancelled","Cancelado","Cancelado"],mk_REFUND_PENDING:["Remboursement demandé","Ranbousman mande","Refund requested","Reembolso solicitado","Reembolso solicitado"],
 mk_REFUNDED:["Remboursé","Ranbouse","Refunded","Reembolsado","Reembolsado"],mk_DISPUTED:["Litige","Dispit","Disputed","En disputa","Em disputa"],
 mk_cats:["Applications|Bots|Templates|Design|Documents|Formations|Autre","Aplikasyon|Bot|Template|Design|Dokiman|Fòmasyon|Lòt","Apps|Bots|Templates|Design|Documents|Courses|Other","Aplicaciones|Bots|Plantillas|Diseño|Documentos|Cursos|Otro","Aplicativos|Bots|Templates|Design|Documentos|Cursos|Outro"]
};
if(window.LX&&LX.extend)LX.extend(D);
const t=k=>window.LX?window.LX.T(k):k;
const $=id=>document.getElementById(id);
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function btn(label,cls,fn){const b=el("button","btn "+(cls||""),label);b.type="button";if(fn)b.onclick=fn;return b}
const usd=c=>c===0?t("mk_free"):"$"+(c/100).toFixed(2);
const CATKEYS=["Aplikasyon","Bot","Template","Design","Dokiman","Fòmasyon","Lòt"];
const catLabel=k=>{const i=CATKEYS.indexOf(k);if(i<0)return k;const L=t("mk_cats").split("|");return L[i]||k};
const S={mode:"space",sub:"catalog",names:{},prod:[],q:"",cat:""};
const css=document.createElement("style");css.textContent=`
#space.mk-on #spTop,#space.mk-on #spBody{display:none!important}
#mkSwitch{display:flex;gap:6px;margin-bottom:12px}#mkSwitch button{flex:1;background:#ffffff0c;border:1px solid var(--line);color:var(--muted);border-radius:12px;padding:10px;font-weight:700}
#mkSwitch button.on{background:linear-gradient(135deg,#ffb53d,#ff7a1a);color:#1a1000;border-color:transparent}
#mkBody .mk-test{background:#ffb53d22;border:1px solid #ffb53d66;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:10px}
#mkBody .mk-card{border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:8px;background:#ffffff08;display:flex;justify-content:space-between;gap:10px;align-items:center;cursor:pointer}
#mkBody .mk-card b{display:block}#mkBody .mk-price{font-weight:800;color:#ffd27a;white-space:nowrap}
#mkBody .mk-tabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:10px}#mkBody .mk-tabs button{flex:none;background:#ffffff0c;border:1px solid var(--line);color:var(--muted);border-radius:20px;padding:8px 14px;font-weight:600;font-size:13px}
#mkBody .mk-tabs button.on{background:#ffffff22;color:#fff;border-color:#ffb53d}
#mkBody .mk-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.mkst{font-size:11px;padding:3px 8px;border-radius:12px;border:1px solid var(--line);white-space:nowrap}
.mksheet label{display:block;font-size:12px;color:var(--muted);margin:10px 0 4px}.mksheet pre{white-space:pre-wrap;word-break:break-word;background:#ffffff0c;border-radius:10px;padding:10px;max-height:40vh;overflow:auto;font-size:13px}
`;document.head.appendChild(css);
let mdl=null;
function sheet(title,build){
 if(!mdl){mdl=el("div","modal");mdl.id="mkModal";mdl.innerHTML='<div class="sheet glass mksheet"><div class="row between"><h2 style="margin:0" id="mkMT"></h2><button class="ibtn s" type="button" aria-label="x" id="mkMX">&times;</button></div><div id="mkMB" style="margin-top:10px"></div></div>';document.body.appendChild(mdl);
  mdl.addEventListener("click",e=>{if(e.target===mdl||e.target.id==="mkMX")mdl.classList.remove("open")})}
 $("mkMT").textContent=title;const b=$("mkMB");b.textContent="";build(b);mdl.classList.add("open")}
function closeSheet(){if(mdl)mdl.classList.remove("open")}
function err(e){const m=(e&&e.message)||"";toast(/could not find the function|does not exist|schema cache/i.test(m)?"SQL 15 ?":(m||t("e_generic")))}
async function loadNames(ids){const need=[...new Set(ids)].filter(i=>i&&!S.names[i]);if(!need.length)return;const r=await sb.from("profiles").select("id,name").in("id",need);(r.data||[]).forEach(p=>S.names[p.id]=p.name||"?")}
const nm=id=>id===user.id?t("you"):(S.names[id]||"?");

/* ---- Atache nan paj Espas la ---- */
function attach(){
 const s=$("space");if(!s)return;
 if(!$("mkSwitch")){
  const sw=el("div");sw.id="mkSwitch";
  const a=el("button","on",t("mk_tab_space"));a.type="button";const b=el("button","",t("mk_tab_market"));b.type="button";
  a.onclick=()=>setMode("space");b.onclick=()=>setMode("market");sw.append(a,b);
  const head=s.querySelector(".pagehead");head.after(sw);
  const mk=el("div");mk.id="mkBody";mk.hidden=true;s.appendChild(mk)}
 sync()}
function sync(){
 const sw=$("mkSwitch");if(!sw)return;
 sw.children[0].textContent=t("mk_tab_space");sw.children[1].textContent=t("mk_tab_market");
 sw.children[0].classList.toggle("on",S.mode==="space");sw.children[1].classList.toggle("on",S.mode==="market");
 const m=S.mode==="market";$("mkBody").hidden=!m;$("space").classList.toggle("mk-on",m);
 if(m)render()}
function setMode(m){S.mode=m;sync()}

/* ---- Rendu ---- */
function render(){
 const root=$("mkBody");root.textContent="";
 if(!sb||!user){root.appendChild(el("div","glass small",t("sp_login")));return}
 root.appendChild(el("div","mk-test",t("mk_test")));
 const tabs=el("div","mk-tabs");[["catalog","mk_catalog"],["library","mk_library"],["store","mk_store"]].forEach(([k,l])=>{const b=el("button",S.sub===k?"on":"",t(l));b.type="button";b.onclick=()=>{S.sub=k;render()};tabs.appendChild(b)});
 root.appendChild(tabs);const body=el("div");body.id="mkContent";root.appendChild(body);
 if(S.sub==="catalog")catalog(body);else if(S.sub==="library")library(body);else store(body)}
async function catalog(body){
 const row=el("div","row");row.style.cssText="gap:8px;margin-bottom:10px";
 const q=el("input");q.placeholder=t("mk_search");q.value=S.q;q.style.cssText="flex:1;min-width:0;width:auto;margin:0";
 const c=el("select");const o0=el("option",null,t("mk_all"));o0.value="";c.appendChild(o0);CATKEYS.forEach(k=>{const o=el("option",null,catLabel(k));o.value=k;c.appendChild(o)});c.value=S.cat;c.style.cssText="width:auto;max-width:45%;margin:0";
 let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{S.q=q.value;list()},250)};c.onchange=()=>{S.cat=c.value;list()};
 row.append(q,c);body.appendChild(row);const box=el("div");body.appendChild(box);
 async function list(){
  box.textContent="";
  let r=sb.from("mp_products").select("id,seller_id,title,description,category,license,price_cents,status").eq("status","published").order("created_at",{ascending:false}).limit(100);
  if(S.cat)r=r.eq("category",S.cat);const res=await r;if(res.error)return err(res.error);
  let d=res.data||[];const k=S.q.trim().toLowerCase();if(k)d=d.filter(p=>(p.title+" "+p.description).toLowerCase().includes(k));
  await loadNames(d.map(p=>p.seller_id));
  if(!d.length){box.appendChild(el("div","glass small",t("mk_none")));return}
  d.forEach(p=>{const cd=el("div","mk-card");const l=el("div");l.style.minWidth="0";l.append(el("b",null,p.title),el("span","small",catLabel(p.category)+" \u00b7 "+t("mk_by")+" "+nm(p.seller_id)));cd.append(l,el("span","mk-price",usd(p.price_cents)));cd.onclick=()=>detail(p);box.appendChild(cd)})}
 list()}
async function detail(p){
 const rv=await sb.from("mp_reviews").select("rating,comment,buyer_id").eq("product_id",p.id).limit(50);
 await loadNames((rv.data||[]).map(x=>x.buyer_id));
 const avg=(rv.data||[]).length?((rv.data.reduce((a,x)=>a+x.rating,0))/rv.data.length).toFixed(1):null;
 sheet(p.title,b=>{
  b.appendChild(el("div","mk-price",usd(p.price_cents)+(avg?"  \u2605 "+avg:"")));
  b.appendChild(el("p","small",catLabel(p.category)+" \u00b7 "+t("mk_by")+" "+nm(p.seller_id)));
  if(p.description)b.appendChild(el("p",null,p.description));
  b.appendChild(el("div","small",t("mk_license")+": "+p.license));
  const row=el("div","mk-row");
  if(p.seller_id!==user.id)row.appendChild(btn(t("mk_buy"),"",async()=>{if(!confirm(t("mk_confirm_buy")))return;const r=await sb.rpc("mp_buy_test",{p_product:p.id});if(r.error)return err(r.error);toast(t("mk_bought"));closeSheet();S.sub="library";render()}));
  if(p.seller_id!==user.id)row.appendChild(btn(t("mk_report"),"secondary",()=>reportForm(p)));
  b.appendChild(row);
  if((rv.data||[]).length){b.appendChild(el("h3",null,t("mk_reviews")));rv.data.forEach(x=>{const d=el("div","small");d.textContent="\u2605".repeat(x.rating)+" \u00b7 "+nm(x.buyer_id)+(x.comment?": "+x.comment:"");d.style.marginBottom="6px";b.appendChild(d)})}})}
function reportForm(p){sheet(t("mk_report"),b=>{const i=el("textarea");i.placeholder=t("mk_reason");i.maxLength=500;b.append(i,btn(t("send"),"",async()=>{if(i.value.trim().length<3)return;const r=await sb.rpc("mp_report",{p_product:p.id,p_reason:i.value});if(r.error)return err(r.error);toast(t("mk_reported"));closeSheet()}))})}
function chip(st){const e=el("span","mkst",t("mk_"+st));return e}
async function library(body){
 const r=await sb.from("mp_orders").select("id,product_id,seller_id,amount_cents,status,created_at").eq("buyer_id",user.id).order("created_at",{ascending:false}).limit(100);
 if(r.error)return err(r.error);const os=r.data||[];
 const pr=os.length?await sb.from("mp_products").select("id,title").in("id",os.map(o=>o.product_id)):{data:[]};const T={};(pr.data||[]).forEach(p=>T[p.id]=p.title);
 await loadNames(os.map(o=>o.seller_id));
 if(!os.length){body.appendChild(el("div","glass small",t("mk_none")));return}
 os.forEach(o=>{const c=el("div","mk-card");c.style.cursor="default";c.style.flexDirection="column";c.style.alignItems="stretch";
  const top=el("div","row between");const l=el("div");l.append(el("b",null,T[o.product_id]||"?"),el("span","small",t("mk_by")+" "+nm(o.seller_id)+" \u00b7 "+usd(o.amount_cents)+" \u00b7 TEST"));top.append(l,chip(o.status));c.appendChild(top);
  const row=el("div","mk-row");
  if(o.status==="FULFILLED"||o.status==="DISPUTED"){row.appendChild(btn(t("mk_open"),"mini",()=>openContent(o,T[o.product_id])))}
  if(o.status==="FULFILLED"){row.appendChild(btn(t("mk_review"),"mini secondary",()=>reviewForm(o)));row.appendChild(btn(t("mk_refund"),"mini secondary",()=>act(o,"refund_request")))}
  if(o.status==="REFUND_PENDING")row.appendChild(btn(t("mk_dispute"),"mini secondary",()=>act(o,"dispute")));
  c.appendChild(row);body.appendChild(c)})}
async function act(o,a){const r=await sb.rpc("mp_order_action",{p_order:o.id,p_action:a});if(r.error)return err(r.error);render()}
async function openContent(o,title){
 const r=await sb.from("mp_product_files").select("content").eq("product_id",o.product_id).maybeSingle();if(r.error)return err(r.error);
 const txt=(r.data&&r.data.content)||"";
 sheet(title||"",b=>{const pre=el("pre");pre.textContent=txt||t("mk_none");b.appendChild(pre);const row=el("div","mk-row");
  row.appendChild(btn(t("mk_copy"),"secondary",async()=>{try{await navigator.clipboard.writeText(txt);toast(t("copied"))}catch(e){toast(t("e_generic"))}}));
  row.appendChild(btn(t("mk_dl"),"secondary",()=>{const a=el("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/plain;charset=utf-8"}));a.download=(title||"produit").replace(/[^\w.\- ]+/g,"_")+".txt";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}));b.appendChild(row)})}
function reviewForm(o){sheet(t("mk_review"),b=>{const rt=el("input");rt.type="number";rt.min=1;rt.max=5;rt.value=5;const cm=el("textarea");cm.maxLength=1000;
 b.append(el("label",null,t("mk_rating")),rt,el("label",null,t("mk_comment")),cm,btn(t("save"),"",async()=>{const r=await sb.rpc("mp_review",{p_product:o.product_id,p_rating:Math.min(5,Math.max(1,+rt.value||5)),p_comment:cm.value});if(r.error)return err(r.error);closeSheet();toast(t("mk_saved"))}))})}
async function store(body){
 const top=el("div","row between");top.style.marginBottom="10px";top.appendChild(btn(t("mk_new"),"",()=>productForm(null)));body.appendChild(top);
 const pr=await sb.from("mp_products").select("id,title,description,category,license,price_cents,status").eq("seller_id",user.id).neq("status","removed").order("created_at",{ascending:false});
 if(pr.error)return err(pr.error);
 body.appendChild(el("h3",null,t("mk_myprod")));
 if(!(pr.data||[]).length)body.appendChild(el("div","glass small",t("mk_none")));
 (pr.data||[]).forEach(p=>{const c=el("div","mk-card");c.style.cursor="default";const l=el("div");l.append(el("b",null,p.title),el("span","small",catLabel(p.category)+" \u00b7 "+usd(p.price_cents)+" \u00b7 "+(p.status==="draft"?t("mk_draft"):t("mk_publish"))));
  const row=el("div","mk-row");row.style.marginTop="0";row.append(btn(t("mk_edit"),"mini secondary",()=>productForm(p)),btn(t("mk_remove"),"mini secondary",async()=>{if(!confirm(t("conf_del")))return;const r=await sb.rpc("mp_remove",{p_product:p.id});if(r.error)return err(r.error);render()}));c.append(l,row);body.appendChild(c)});
 body.appendChild(el("h3",null,t("mk_sales")));
 const od=await sb.from("mp_orders").select("id,product_id,buyer_id,amount_cents,fee_cents,status,created_at").eq("seller_id",user.id).order("created_at",{ascending:false}).limit(100);
 const os=od.data||[];if(!os.length){body.appendChild(el("div","glass small",t("mk_none")));return}
 const T={};pr.data.forEach(p=>T[p.id]=p.title);await loadNames(os.map(o=>o.buyer_id));
 os.forEach(o=>{const c=el("div","mk-card");c.style.cursor="default";c.style.flexDirection="column";c.style.alignItems="stretch";
  const tp=el("div","row between");const l=el("div");l.append(el("b",null,T[o.product_id]||"?"),el("span","small",nm(o.buyer_id)+" \u00b7 "+usd(o.amount_cents)+" \u00b7 "+t("mk_fee")+" "+usd(o.fee_cents)));tp.append(l,chip(o.status));c.appendChild(tp);
  if(o.status==="REFUND_PENDING"||o.status==="DISPUTED"){const row=el("div","mk-row");row.appendChild(btn(t("mk_approve"),"mini secondary",()=>act(o,"refund_approve")));c.appendChild(row)}
  body.appendChild(c)})}
async function productForm(p){
 let content="";if(p){const f=await sb.from("mp_product_files").select("content").eq("product_id",p.id).maybeSingle();content=(f.data&&f.data.content)||""}
 sheet(p?t("mk_edit"):t("mk_new"),b=>{
  const ti=el("input");ti.placeholder=t("title");ti.maxLength=120;ti.value=p?p.title:"";
  const de=el("textarea");de.placeholder=t("mk_desc");de.maxLength=4000;de.value=p?p.description:"";
  const ca=el("select");CATKEYS.forEach(k=>{const o=el("option",null,catLabel(k));o.value=k;ca.appendChild(o)});ca.value=p?p.category:"Lòt";
  const li=el("input");li.maxLength=80;li.value=p?p.license:"";li.placeholder=t("mk_license");
  const pc=el("input");pc.type="number";pc.min=0;pc.step="0.01";pc.value=p?(p.price_cents/100).toFixed(2):"";
  const co=el("textarea");co.placeholder=t("mk_content");co.value=content;co.maxLength=300000;
  const stt=el("select");[["published","mk_publish"],["draft","mk_draft"]].forEach(([v,k])=>{const o=el("option",null,t(k));o.value=v;stt.appendChild(o)});stt.value=p?p.status:"published";
  b.append(ti,de,el("label",null,t("mk_cat")),ca,el("label",null,t("mk_license")),li,el("label",null,t("mk_price")),pc,el("label",null,t("mk_content")),co,stt,
   btn(t("save"),"",async()=>{const cents=Math.round(parseFloat(pc.value)*100);if(ti.value.trim().length<2||!(cents>=0)||cents>1000000)return toast(t("mk_bad"));
    const r=await sb.rpc("mp_save_product",{p_id:p?p.id:null,p_title:ti.value,p_desc:de.value,p_cat:ca.value,p_license:li.value,p_price_cents:cents,p_content:co.value,p_status:stt.value});
    if(r.error)return err(r.error);closeSheet();toast(t("mk_saved"));render()}))})}
document.addEventListener("lunax-lang",()=>{if($("mkSwitch"))sync()});
window.MK={attach,sync};
})();
