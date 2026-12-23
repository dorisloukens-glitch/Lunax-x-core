/* LUNAX X-CORE : modil ESPAS TRAVAY (espas pèsonèl + ekip, 6 zouti). Mande SQL 14 (4 moso). */
(function(){
"use strict";
const t=k=>window.LX?window.LX.T(k):k;
const $=id=>document.getElementById(id);
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
const TOOLS=["doc","task","file","code","note","chat"];const EXT={};
const TEMPLATE='<!doctype html>\n<html>\n<head>\n<meta charset="utf-8">\n<style>\n body{font-family:sans-serif;padding:20px}\n</style>\n</head>\n<body>\n<h1>Bonjou</h1>\n<script>\n // JavaScript ou isit la\n<\/script>\n</body>\n</html>';
const CENTERS=[ // [non, kategori, estati] estati: a=disponib, d=an devlopman, p=planifye
 ["Documents","Documents","a"],["Tasks / Kanban","Business","a"],["Files (text)","Documents","a"],["Code Studio (HTML/CSS/JS + preview)","Software","a"],["Notes","Documents","a"],["Team chat","Communication","a"],
 ["Web Development Center","Web","p"],["Mobile App Center","Mobile","p"],["AI & Machine Learning Center","AI","p"],["Bot Development Center","Bots","p"],["Cybersecurity Center","Security","p"],
 ["Cloud & DevOps Center","DevOps","p"],["Database Engineering Center","Data","p"],["Data Science & Analytics","Data","p"],["Design & Creative Center","Design","p"],
 ["Video & Audio Production","Media","p"],["3D & Engineering Center","Engineering","p"],["Scientific Research Center","Research","p"],["Documents & Office (PDF, sheets, slides)","Office","p"],
 ["Business & Management (CRM)","Business","p"],["Finance & Accounting Tools","Finance","p"],["Marketing & Communication","Marketing","p"],["Automation Center","Automation","p"],
 ["Testing & Quality Center","Quality","p"],["Education & Learning Center","Education","p"],["Logistics & Operations","Operations","p"],["Architecture & Construction","Architecture","p"],
 ["Marketplace","Commerce","p"],["Luna X Connect / API","Platform","p"],["Wallet (sandbox)","Finance","p"]];
const S={ws:null,role:null,list:[],tool:"doc",view:"list",item:null,dirty:false,saving:false,timer:null,members:[],names:{},ch:null,loaded:false,prev:false};

const css=document.createElement("style");css.textContent=`
#space .sp-bar{display:flex;gap:8px;align-items:center;margin-bottom:10px}#space .sp-bar select{flex:1;min-width:0}
#space .sp-tabs{display:flex;gap:6px;overflow-x:auto;margin:10px 0}#space .sp-tabs button{white-space:nowrap;flex:none;background:#ffffff0c;border:1px solid var(--line);color:var(--muted);border-radius:20px;padding:8px 14px;font-weight:600;font-size:13px}
#space .sp-tabs button.on{background:linear-gradient(135deg,#ffb53d,#ff7a1a);color:#1a1000;border-color:transparent}
#space .sp-item{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:12px;border:1px solid var(--line);border-radius:12px;margin-bottom:8px;background:#ffffff08;cursor:pointer}
#space .sp-item b{display:block;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#space .sp-ed input.sp-title{font-weight:700;font-size:17px}#space .sp-ed textarea{min-height:46vh;font-size:14px;line-height:1.5}
#space .sp-ed textarea.mono{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;white-space:pre;overflow:auto}
#space .sp-stat{font-size:12px;color:var(--muted)}#space .sp-stat.ok{color:#5be08c}#space .sp-stat.bad{color:#ff7a7a}
#space .sp-prev{width:100%;height:46vh;border:1px solid var(--line);border-radius:10px;background:#fff}
#space .sp-banner{background:#ffb53d22;border:1px solid #ffb53d66;border-radius:10px;padding:10px;margin-bottom:10px;font-size:13px;display:flex;gap:8px;align-items:center;justify-content:space-between}
#space .sp-col{margin-bottom:14px}#space .sp-col h3{margin:0 0 8px;font-size:14px;display:flex;justify-content:space-between}
#space .sp-card{border:1px solid var(--line);border-radius:12px;padding:10px;margin-bottom:8px;background:#ffffff08}
#space .sp-card b{display:block;margin-bottom:4px}#space .sp-card .row{gap:6px;flex-wrap:wrap}
#space .sp-chat{display:flex;flex-direction:column;gap:6px;max-height:50vh;overflow:auto;padding:4px;margin-bottom:10px}
#space .sp-msg{max-width:84%;padding:8px 11px;border-radius:14px;background:#ffffff12;font-size:14px;word-break:break-word}
#space .sp-msg.me{align-self:flex-end;background:#ffb53d33}#space .sp-msg small{display:block;color:var(--muted);font-size:11px;margin-bottom:2px}
.spsheet .mrow{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--line);flex-wrap:wrap}
.spsheet .code{font-family:ui-monospace,Menlo,monospace;font-size:22px;letter-spacing:2px;text-align:center;padding:12px;border:1px dashed #ffb53d88;border-radius:12px;margin:8px 0;color:#ffd27a}
.spsheet .mrow>div:first-child{flex:1;min-width:0}.spsheet .st{white-space:nowrap;font-size:11px;padding:3px 8px;border-radius:12px;border:1px solid var(--line)}.spsheet .st.a{color:#5be08c;border-color:#5be08c66}.spsheet .st.p{color:var(--muted)}.spsheet .st.d{color:#ffd27a}
.spsheet label{display:block;font-size:12px;color:var(--muted);margin:10px 0 4px}
`;document.head.appendChild(css);

function rpcErr(e){const m=(e&&e.message)||"";toast(/could not find the function|does not exist|schema cache|relation .* does not exist/i.test(m)?t("e_sql"):(m||t("e_generic")))}
function canEdit(){return !!S.role&&S.role!=="viewer"}
function canManage(){return S.role==="owner"||S.role==="manager"}
function nameOf(uid){return uid===user.id?t("you"):(S.names[uid]||"...")}

/* ---------- Modal jenerik ---------- */
let mdl=null;
function sheet(title,build){
 if(!mdl){mdl=el("div","modal");mdl.id="spModal";mdl.innerHTML='<div class="sheet glass spsheet"><div class="row between"><h2 style="margin:0" id="spMT"></h2><button class="ibtn s" type="button" aria-label="x" id="spMX">&times;</button></div><div id="spMB" style="margin-top:10px"></div></div>';document.body.appendChild(mdl);
  mdl.addEventListener("click",e=>{if(e.target===mdl||e.target.id==="spMX")mdl.classList.remove("open")})}
 $("spMT").textContent=title;const b=$("spMB");b.textContent="";build(b);mdl.classList.add("open");return b}
function closeSheet(){if(mdl)mdl.classList.remove("open")}
function btn(label,cls,fn){const b=el("button","btn "+(cls||""),label);b.type="button";if(fn)b.onclick=fn;return b}

/* ---------- Chajman espas yo ---------- */
async function load(){
 const root=$("spBody");
 if(!sb||!user){root.textContent="";root.appendChild(el("div","glass small",t("sp_login")));$("spTop").hidden=true;return}
 $("spTop").hidden=false;
 let r=await sb.rpc("ensure_personal_workspace");if(r.error){rpcErr(r.error);root.textContent="";return}
 const [w,m]=await Promise.all([sb.from("workspaces").select("id,name,kind,owner_id,max_members").order("created_at"),sb.from("workspace_members").select("workspace_id,role").eq("user_id",user.id)]);
 if(w.error){rpcErr(w.error);return}
 const roles={};(m.data||[]).forEach(x=>roles[x.workspace_id]=x.role);
 S.list=(w.data||[]).map(x=>Object.assign({},x,{role:roles[x.id]||"viewer"}));
 let want=null;try{want=localStorage.getItem("lunaxWs")}catch(e){}
 const pick=S.list.find(x=>x.id===want)||S.list.find(x=>x.kind==="personal")||S.list[0];
 S.loaded=true;await setWs(pick?pick.id:null)}
async function setWs(id){
 const w=S.list.find(x=>x.id===id);S.ws=w||null;S.role=w?w.role:null;S.view="list";S.item=null;S.dirty=false;
 try{if(id)localStorage.setItem("lunaxWs",id)}catch(e){}
 const sel=$("spSel");sel.textContent="";S.list.forEach(x=>{const o=el("option",null,x.kind==="personal"?t("sp_personal"):x.name);o.value=x.id;sel.appendChild(o)});if(w)sel.value=w.id;
 await loadMembers();subscribe();render()}
async function loadMembers(){
 S.members=[];S.names={};if(!S.ws)return;
 const r=await sb.rpc("ws_members",{p_ws:S.ws.id});if(r.error)return;
 S.members=r.data||[];S.members.forEach(m=>S.names[m.user_id]=m.name||m.luna_id||"?");
 $("spInfo").textContent=t("r_"+S.role)+" \u00b7 "+S.members.length+" "+t("members").toLowerCase()}

/* ---------- Realtime ---------- */
function subscribe(){
 if(S.ch){try{sb.removeChannel(S.ch)}catch(e){}S.ch=null}
 if(!S.ws)return;const id=S.ws.id;
 S.ch=sb.channel("ws-"+id)
  .on("postgres_changes",{event:"*",schema:"public",table:"ws_items",filter:"workspace_id=eq."+id},p=>onItemEvt(p))
  .on("postgres_changes",{event:"INSERT",schema:"public",table:"ws_messages",filter:"workspace_id=eq."+id},p=>onMsg(p.new))
  .subscribe()}
function onItemEvt(p){
 if(S.view==="list"&&(S.tool==="task"||S.tool===(p.new&&p.new.tool)||S.tool===(p.old&&p.old.tool)))renderList();
 if(S.view==="edit"&&S.item&&p.new&&p.new.id===S.item.id&&p.new.version>S.item.version&&p.new.updated_by!==user.id){
  const b=$("spBanner");if(b){b.hidden=false;b.querySelector("span").textContent=t("newer")}}}
let chatMsgs=[];
function onMsg(m){if(!m)return;chatMsgs.push(m);if(S.view==="list"&&S.tool==="chat")drawChat()}

/* ---------- Rendu prensipal ---------- */
function render(){
 const tabs=$("spTabs");tabs.textContent="";
 TOOLS.forEach(k=>{const b=el("button",S.tool===k?"on":"",t("t_"+k));b.type="button";b.onclick=async()=>{if(S.view==="edit"&&!(await leaveItem()))return;S.tool=k;S.view="list";render()};tabs.appendChild(b)});
 tabs.hidden=S.view==="edit";
 const mb=$("spMembers");mb.hidden=!S.ws||S.ws.kind==="personal";
 if(S.view==="edit")renderEditor();else renderList()}

async function renderList(){
 const root=$("spBody");root.textContent="";if(!S.ws)return;
 if(S.tool==="chat")return renderChat();
 if(S.tool==="task")return renderKanban();
 const top=el("div","row between");top.style.marginBottom="10px";
 if(canEdit()){top.appendChild(btn("+ "+t("new"),"",()=>openItem(null,S.tool)));
  if(S.tool==="file"){const imp=btn(t("import"),"secondary",()=>importFile());top.appendChild(imp)}}
 else top.appendChild(el("span","small",t("st_ro")));
 root.appendChild(top);
 const box=el("div");root.appendChild(box);
 const r=await sb.from("ws_items").select("id,title,version,updated_at,updated_by").eq("workspace_id",S.ws.id).eq("tool",S.tool).order("updated_at",{ascending:false}).limit(200);
 if(r.error){rpcErr(r.error);return}
 if(!(r.data||[]).length){box.appendChild(el("div","glass small",t("empty")));return}
 r.data.forEach(it=>{const c=el("div","sp-item");const l=el("div");l.style.minWidth="0";const b=el("b",null,it.title);const s=el("span","small",nameOf(it.updated_by)+" \u00b7 v"+it.version+" \u00b7 "+new Date(it.updated_at).toLocaleString());l.append(b,s);c.appendChild(l);c.onclick=()=>openItem(it.id,S.tool);box.appendChild(c)})}

/* ---------- Kanban ---------- */
async function renderKanban(){
 const root=$("spBody");root.textContent="";
 if(canEdit())root.appendChild(btn("+ "+t("new"),"",()=>taskForm(null)));
 const r=await sb.from("ws_items").select("id,title,content,status,version,created_by").eq("workspace_id",S.ws.id).eq("tool","task").order("updated_at",{ascending:false}).limit(300);
 if(r.error){rpcErr(r.error);return}
 const cols=["todo","doing","done"];
 cols.forEach((st,ci)=>{
  const col=el("div","sp-col");const items=(r.data||[]).filter(x=>x.status===st);
  const h=el("h3");h.append(el("span",null,t(st)),el("span","small",String(items.length)));col.appendChild(h);
  if(!items.length)col.appendChild(el("div","small","-"));
  items.forEach(it=>{const c=el("div","sp-card");c.appendChild(el("b",null,it.title));if(it.content)c.appendChild(el("div","small",it.content.slice(0,140)));
   if(canEdit()){const row=el("div","row");row.style.marginTop="8px";
    if(ci>0)row.appendChild(btn("\u2039","mini secondary",()=>moveTask(it,cols[ci-1])));
    if(ci<2)row.appendChild(btn("\u203A","mini secondary",()=>moveTask(it,cols[ci+1])));
    row.appendChild(btn(t("edit"),"mini secondary",()=>taskForm(it)));
    if(S.role!=="viewer"&&(it.created_by===user.id||canManage()))row.appendChild(btn(t("del"),"mini secondary",()=>delItem(it.id)));
    c.appendChild(row)}
   col.appendChild(c)});
  root.appendChild(col)})}
async function moveTask(it,st){const r=await sb.rpc("ws_save_item",{p_ws:S.ws.id,p_id:it.id,p_tool:"task",p_title:it.title,p_content:it.content,p_status:st,p_expected:null});if(r.error)return rpcErr(r.error);renderKanban()}
function taskForm(it){
 sheet(it?t("edit"):t("new"),b=>{
  const ti=el("input");ti.placeholder=t("title");ti.maxLength=200;ti.value=it?it.title:"";
  const de=el("textarea");de.placeholder=t("task_desc");de.value=it?it.content:"";
  b.append(ti,de);
  b.appendChild(btn(t("save"),"",async()=>{if(!ti.value.trim())return;
   const r=await sb.rpc("ws_save_item",{p_ws:S.ws.id,p_id:it?it.id:null,p_tool:"task",p_title:ti.value.trim(),p_content:de.value,p_status:it?it.status:"todo",p_expected:null});
   if(r.error)return rpcErr(r.error);closeSheet();renderKanban()}))})}

/* ---------- Editè (dokiman, fichye, kòd, nòt) ---------- */
async function openItem(id,tool){
 if(id){const r=await sb.from("ws_items").select("*").eq("id",id).maybeSingle();if(r.error||!r.data)return rpcErr(r.error||{message:t("e_generic")});S.item=r.data}
 else S.item={id:null,tool,title:"",content:EXT[tool]?EXT[tool].blank():tool==="code"?TEMPLATE:"",version:0,status:"todo"};
 S.view="edit";S.dirty=false;S.prev=false;render()}
function renderEditor(){
 const root=$("spBody");root.textContent="";const it=S.item,ro=!canEdit();
 const wrap=el("div","sp-ed");
 const ban=el("div","sp-banner");ban.id="spBanner";ban.hidden=true;ban.append(el("span"),btn(t("reload"),"mini",async()=>{S.dirty=false;await openItem(it.id,it.tool)}));wrap.appendChild(ban);
 const bar=el("div","row between");bar.style.marginBottom="8px";
 const back=btn("\u2190 "+t("back"),"mini secondary",async()=>{if(await leaveItem()){S.view="list";S.item=null;render()}});
 const stat=el("span","sp-stat");stat.id="spStat";stat.textContent=ro?t("st_ro"):(it.id?t("st_saved")+" \u00b7 v"+it.version:t("st_unsaved"));if(it.id&&!ro)stat.classList.add("ok");
 bar.append(back,stat);wrap.appendChild(bar);
 const ti=el("input","sp-title");ti.id="spTitle";ti.placeholder=t("title");ti.maxLength=200;ti.value=it.title;ti.disabled=ro;
 const ta=el("textarea",(it.tool==="code"||it.tool==="file")?"mono":"");ta.id="spText";ta.value=it.content;ta.disabled=ro;ta.spellcheck=it.tool!=="code"&&it.tool!=="file";
 const onIn=()=>{if(ro)return;S.dirty=true;const s=$("spStat");s.textContent=t("st_unsaved");s.className="sp-stat";clearTimeout(S.timer);S.timer=setTimeout(()=>save(false),2500)};
 ti.oninput=onIn;ta.oninput=onIn;wrap.append(ti,ta);
 if(EXT[it.tool]){ta.hidden=true;const ex=el("div","sp-ext");wrap.appendChild(ex);try{EXT[it.tool].render(ex,{content:it.content,ro,update:s=>{ta.value=s;onIn()},title:()=>ti.value})}catch(e){ex.textContent=String(e)}}
 const pv=el("iframe","sp-prev");pv.id="spPrev";pv.setAttribute("sandbox","allow-scripts");pv.hidden=true;pv.title="preview";wrap.appendChild(pv);
 const tb=el("div","row");tb.style.cssText="margin-top:10px;gap:8px;flex-wrap:wrap";
 if(!ro)tb.appendChild(btn(t("save"),"",()=>save(true)));
 if(it.tool==="code")tb.appendChild(btn(t("preview"),"secondary",()=>{S.prev=!S.prev;pv.hidden=!S.prev;ta.hidden=S.prev;if(S.prev)pv.srcdoc=ta.value}));
 if(it.id)tb.appendChild(btn(t("history"),"secondary",showHistory));
 tb.appendChild(btn(t("download"),"secondary",download));
 if(it.id&&(it.created_by===user.id||canManage())&&!ro)tb.appendChild(btn(t("del"),"secondary",()=>delItem(it.id,true)));
 wrap.appendChild(tb);root.appendChild(wrap)}
function stat(k,cls,extra){const s=$("spStat");if(!s)return;s.textContent=t(k)+(extra||"");s.className="sp-stat"+(cls?" "+cls:"")}
async function save(manual){
 if(!S.item||!canEdit()||!$("spTitle"))return true;
 if(S.saving){S.again=true;return true}
 if(!S.dirty&&S.item.id&&!manual)return true;
 const title=$("spTitle").value,content=$("spText").value;
 if(content.length>300000){toast("300 000 max");return false}
 clearTimeout(S.timer);S.saving=true;stat("st_saving");
 const r=await sb.rpc("ws_save_item",{p_ws:S.ws.id,p_id:S.item.id,p_tool:S.item.tool,p_title:title,p_content:content,p_status:"todo",p_expected:S.item.id?S.item.version:null});
 S.saving=false;
 if(r.error){stat("st_err","bad");rpcErr(r.error);return false}
 const d=r.data;
 if(d&&d.ok){S.item.id=d.id;S.item.version=d.version;S.item.title=title;
  const same=$("spTitle")&&$("spTitle").value===title&&$("spText").value===content;
  if(same){S.dirty=false;stat("st_saved","ok"," \u00b7 v"+d.version)}else{S.timer=setTimeout(()=>save(false),800)}
  if(S.again){S.again=false;S.timer=setTimeout(()=>save(false),300)}return true}
 if(d&&d.conflict){conflict(d);return false}
 stat("st_err","bad");return false}
function conflict(d){
 stat("st_err","bad");
 sheet(t("conflict"),b=>{
  b.appendChild(el("p","small","v"+d.version));
  b.appendChild(btn(t("take_server"),"",()=>{S.item.version=d.version;S.item.title=d.title;S.item.content=d.content;S.dirty=false;closeSheet();renderEditor()}));
  const k=btn(t("keep_mine"),"secondary",()=>{S.item.version=d.version;closeSheet();S.dirty=true;save(true)});k.style.marginTop="8px";b.appendChild(k)})}
async function leaveItem(){
 clearTimeout(S.timer);
 if(S.dirty&&canEdit()){const ok=await save(true);if(!ok&&!confirm(t("st_err")+"\n"+t("back")+"?"))return false}
 return true}
async function delItem(id,fromEditor){
 if(!confirm(t("conf_del")))return;
 const r=await sb.rpc("ws_delete_item",{p_id:id});if(r.error)return rpcErr(r.error);
 S.dirty=false;if(fromEditor){S.view="list";S.item=null}render()}
function fname(){const it=S.item,d=EXT[it.tool],ext=d?(d.ext||".json"):it.tool==="code"?".html":it.tool==="doc"?".md":it.tool==="note"?".txt":"";const n=($("spTitle").value||"lunax").replace(/[^\w.\- ]+/g,"_").slice(0,60);return /\.[a-z0-9]{1,5}$/i.test(n)?n:n+ext}
function download(){const d=EXT[S.item.tool];const b=new Blob([d&&d.exportText?d.exportText($("spText").value):$("spText").value],{type:"text/plain;charset=utf-8"});const a=el("a");a.href=URL.createObjectURL(b);a.download=fname();document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function importFile(){
 const i=el("input");i.type="file";i.accept=".txt,.md,.html,.css,.js,.json,.py,.csv,.xml,.sql,.ts,.yml,.yaml,.ini,.log,text/*";
 i.onchange=async()=>{const f=i.files[0];if(!f)return;if(f.size>200*1024)return toast("200 Ko max");const tx=await f.text();if(tx.indexOf("\u0000")>=0)return toast(t("e_generic"));
  S.item={id:null,tool:"file",title:f.name,content:tx,version:0,status:"todo"};S.view="edit";render();S.dirty=true;save(true)};i.click()}
async function showHistory(){
 const r=await sb.from("ws_item_versions").select("version,title,saved_by,saved_at").eq("item_id",S.item.id).order("version",{ascending:false}).limit(50);
 if(r.error)return rpcErr(r.error);
 sheet(t("history"),b=>{(r.data||[]).forEach(v=>{const row=el("div","mrow");const l=el("div");l.append(el("b",null,t("version")+" "+v.version),el("div","small",nameOf(v.saved_by)+" \u00b7 "+new Date(v.saved_at).toLocaleString()));row.appendChild(l);
   if(canEdit()&&v.version!==S.item.version)row.appendChild(btn(t("restore"),"mini secondary",async()=>{const x=await sb.rpc("ws_restore_version",{p_id:S.item.id,p_version:v.version});if(x.error)return rpcErr(x.error);closeSheet();S.dirty=false;await openItem(S.item.id,S.item.tool)}));
   b.appendChild(row)})})}

/* ---------- Chat ekip ---------- */
async function renderChat(){
 const root=$("spBody");root.textContent="";
 const box=el("div","sp-chat");box.id="spChat";root.appendChild(box);
 if(canEdit()){const row=el("div","row");const i=el("input");i.id="spMsg";i.placeholder=t("msg_ph");i.maxLength=2000;i.style.flex="1";
  const go=btn(t("send"),"",async()=>{const v=i.value.trim();if(!v)return;i.value="";const r=await sb.from("ws_messages").insert({workspace_id:S.ws.id,user_id:user.id,content:v});if(r.error){i.value=v;rpcErr(r.error)}});
  i.onkeydown=e=>{if(e.key==="Enter")go.click()};row.append(i,go);root.appendChild(row)}
 const r=await sb.from("ws_messages").select("id,user_id,content,created_at").eq("workspace_id",S.ws.id).order("id",{ascending:false}).limit(60);
 if(r.error)return rpcErr(r.error);chatMsgs=(r.data||[]).reverse();drawChat()}
function drawChat(){
 const box=$("spChat");if(!box)return;box.textContent="";
 const seen=new Set();chatMsgs=chatMsgs.filter(m=>!seen.has(m.id)&&seen.add(m.id));
 if(!chatMsgs.length)box.appendChild(el("div","small",t("empty")));
 chatMsgs.forEach(m=>{const d=el("div","sp-msg"+(m.user_id===user.id?" me":""));d.appendChild(el("small",null,nameOf(m.user_id)+" \u00b7 "+new Date(m.created_at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})));d.appendChild(el("span",null,m.content));box.appendChild(d)});
 box.scrollTop=box.scrollHeight}

/* ---------- Ekip, manm, kòd ---------- */
function teamSheet(){
 if(!S.ws||S.ws.kind==="personal")return;
 loadMembers().then(async()=>{
  const inv=canManage()?await sb.from("ws_invites").select("code,expires_at").eq("workspace_id",S.ws.id).maybeSingle():{data:null};
  const act=await sb.from("ws_activity").select("action,title,user_id,created_at").eq("workspace_id",S.ws.id).order("id",{ascending:false}).limit(25);
  sheet(S.ws.name,b=>{
   b.appendChild(el("h3",null,t("members")+" ("+S.members.length+"/"+S.ws.max_members+")"));
   S.members.forEach(m=>{const row=el("div","mrow");const l=el("div");l.append(el("b",null,(m.name||"?")+(m.user_id===user.id?" ("+t("you")+")":"")),el("div","small",(m.luna_id||"")));row.appendChild(l);
    const canChange=canManage()&&m.role!=="owner"&&m.user_id!==user.id&&!(S.role==="manager"&&m.role==="manager");
    if(canChange){const sel=el("select");["manager","developer","designer","security","researcher","tester","collaborator","viewer"].filter(r=>S.role==="owner"||r!=="manager").forEach(r=>{const o=el("option",null,t("r_"+r));o.value=r;sel.appendChild(o)});sel.value=m.role;
     sel.onchange=async()=>{const r=await sb.rpc("ws_set_role",{p_ws:S.ws.id,p_user:m.user_id,p_role:sel.value});if(r.error)rpcErr(r.error);teamSheet()};row.appendChild(sel);
     row.appendChild(btn(t("remove"),"mini secondary",async()=>{const r=await sb.rpc("ws_remove_member",{p_ws:S.ws.id,p_user:m.user_id});if(r.error)rpcErr(r.error);teamSheet();loadMembers()}))}
    else row.appendChild(el("span","st",t("r_"+m.role)));
    b.appendChild(row)});
   if(canManage()){
    b.appendChild(el("h3",null,t("invite")));
    const c=inv.data;b.appendChild(el("div","code",c?c.code:t("no_code")));
    if(c&&c.expires_at)b.appendChild(el("div","small",new Date(c.expires_at).toLocaleString()));
    const d=el("input");d.type="number";d.min=1;d.max=365;d.placeholder=t("days");const mx=el("input");mx.type="number";mx.min=1;mx.max=500;mx.value=S.ws.max_members;
    b.append(el("label",null,t("days")),d,el("label",null,t("maxm")),mx);
    const row=el("div","row");row.style.cssText="margin-top:10px;gap:8px;flex-wrap:wrap";
    row.appendChild(btn(t("new_code"),"",async()=>{const r=await sb.rpc("ws_new_code",{p_ws:S.ws.id,p_days:d.value?+d.value:null,p_max:mx.value?+mx.value:null});if(r.error)return rpcErr(r.error);S.ws.max_members=+mx.value||S.ws.max_members;teamSheet()}));
    if(c){row.appendChild(btn(t("copy"),"secondary",async()=>{try{await navigator.clipboard.writeText(c.code);toast(t("copied"))}catch(e){toast(c.code)}}));
     row.appendChild(btn(t("revoke"),"secondary",async()=>{const r=await sb.rpc("ws_revoke_code",{p_ws:S.ws.id});if(r.error)return rpcErr(r.error);teamSheet()}))}
    b.appendChild(row)}
   b.appendChild(el("h3",null,t("activity")));
   (act.data||[]).forEach(a=>{b.appendChild(el("div","small",new Date(a.created_at).toLocaleString()+" \u00b7 "+nameOf(a.user_id)+" \u00b7 "+a.action+(a.title?": "+a.title:"")))});
   const f=el("div","row");f.style.cssText="margin-top:14px;gap:8px";
   if(S.role!=="owner")f.appendChild(btn(t("leave"),"secondary",async()=>{if(!confirm(t("conf_del")))return;const r=await sb.rpc("ws_remove_member",{p_ws:S.ws.id,p_user:user.id});if(r.error)return rpcErr(r.error);closeSheet();load()}));
   else f.appendChild(btn(t("del_ws"),"secondary",async()=>{if(!confirm(t("conf_del")))return;const r=await sb.rpc("ws_delete_workspace",{p_ws:S.ws.id});if(r.error)return rpcErr(r.error);closeSheet();try{localStorage.removeItem("lunaxWs")}catch(e){}load()}));
   b.appendChild(f)})})}
function newTeamSheet(){sheet(t("sp_new_team"),b=>{const i=el("input");i.placeholder=t("sp_name_ph");i.maxLength=80;b.append(i,btn(t("create"),"",async()=>{if(!i.value.trim())return;const r=await sb.rpc("create_workspace",{p_name:i.value.trim()});if(r.error)return rpcErr(r.error);closeSheet();try{localStorage.setItem("lunaxWs",r.data)}catch(e){}await load()}))})}
function joinSheet(){sheet(t("sp_join"),b=>{const i=el("input");i.placeholder=t("sp_code_ph");i.maxLength=12;i.autocapitalize="characters";b.append(i,btn(t("join"),"",async()=>{if(!i.value.trim())return;const r=await sb.rpc("ws_join",{p_code:i.value.trim()});if(r.error)return rpcErr(r.error);closeSheet();toast(t("joined"));try{localStorage.setItem("lunaxWs",r.data)}catch(e){}await load()}))})}
function toolsSheet(){sheet(t("sp_tools_all"),b=>{b.appendChild(el("p","small",t("tools_note")));
 CENTERS.forEach(c=>{const row=el("div","mrow");const l=el("div");l.append(el("b",null,c[0]),el("div","small",c[1]));row.appendChild(l);row.appendChild(el("span","st "+c[2],t(c[2]==="a"?"s_avail":c[2]==="d"?"s_dev":"s_plan")));b.appendChild(row)})})}
function moreSheet(){sheet(t("sp_title"),b=>{
 [[t("sp_new_team"),newTeamSheet],[t("sp_join"),joinSheet],[t("sp_tools_all"),toolsSheet]].forEach(([l,f])=>{const x=btn(l,"secondary",f);x.style.cssText="width:100%;margin-bottom:8px";b.appendChild(x)})})}

/* ---------- Estrikti paj la ---------- */
function build(){
 const s=$("space");if(!s||$("spBody"))return;
 s.innerHTML='<div class="pagehead"><div><h1 data-t="sp_title"></h1><p class="sub" data-t="sp_sub"></p></div><button class="ibtn" id="spMore" type="button" aria-label="Menu">&#8943;</button></div>'+
 '<div id="spTop"><div class="glass"><div class="sp-bar"><select id="spSel" aria-label="Workspace"></select><button class="btn mini secondary" id="spMembers" type="button" data-t="sp_team_manage" hidden></button></div><div class="small" id="spInfo"></div></div><div class="sp-tabs" id="spTabs"></div></div><div id="spBody"></div>';
 window.LX&&LX.apply(s);
 $("spSel").onchange=async e=>{if(S.view==="edit"&&!(await leaveItem()))return;setWs(e.target.value)};
 $("spMembers").onclick=teamSheet;$("spMore").onclick=moreSheet}
document.addEventListener("lunax-lang",()=>{if($("spBody")&&user&&S.ws){const sel=$("spSel");[...sel.options].forEach(o=>{const w=S.list.find(x=>x.id===o.value);if(w)o.textContent=w.kind==="personal"?t("sp_personal"):w.name});loadMembers();render()}else if($("spBody"))load()});
window.addEventListener("beforeunload",e=>{if(S.dirty){e.preventDefault();e.returnValue=""}});
window.ESP={
 registerTool(def){EXT[def.key]=def;if(TOOLS.indexOf(def.key)<0)TOOLS.splice(TOOLS.indexOf("chat"),0,def.key);CENTERS.forEach(c=>{if(def.center&&c[0]===def.center)c[2]=def.status||"a"})},
 show(){build();load()},
 onUser(u){
  if(!u){S.ws=null;S.list=[];S.loaded=false;if(S.ch&&sb){try{sb.removeChannel(S.ch)}catch(e){}S.ch=null}return}
  const l=u.user_metadata&&u.user_metadata.lang;if(l&&window.LX&&LX.lang!==l)LX.setLang(l,false);
  if($("space")&&$("space").classList.contains("active"))load()}
};
})();
