/* LUNAX X-CORE : sistèm lang (fr, ht, en, es, pt). Lòd chak tablo: [fr, ht, en, es, pt] */
(function(){
const LANGS=[["fr","Français"],["ht","Kreyòl ayisyen"],["en","English"],["es","Español"],["pt","Português"]];
const D={
 g_tag:["Travail, projets et paiements en sécurité","Travay, pwojè ak peman an sekirite","Work, projects and payments, securely","Trabajo, proyectos y pagos con seguridad","Trabalho, projetos e pagamentos com segurança"],
 g_in:["Se connecter","Konekte","Sign in","Iniciar sesión","Entrar"],
 g_up:["Créer un compte","Kreye yon kont","Create account","Crear cuenta","Criar conta"],
 g_up_go:["Créer mon compte","Kreye kont mwen","Create my account","Crear mi cuenta","Criar minha conta"],
 g_name:["Votre nom","Non ou","Your name","Tu nombre","Seu nome"],
 g_email:["E-mail","Imèl","Email","Correo electrónico","E-mail"],
 g_pass:["Mot de passe (6 caractères min.)","Modpas (6 karaktè minimòm)","Password (min. 6 characters)","Contraseña (mín. 6 caracteres)","Senha (mín. 6 caracteres)"],
 g_show:["Afficher","Montre","Show","Mostrar","Mostrar"],
 g_hide:["Masquer","Kache","Hide","Ocultar","Ocultar"],
 g_forgot:["Mot de passe oublié ?","Modpas bliye?","Forgot password?","¿Olvidaste tu contraseña?","Esqueceu a senha?"],
 g_privacy:["Politique de confidentialité","Politik konfidansyalite","Privacy policy","Política de privacidad","Política de privacidade"],
 g_agree:["J'accepte la","Mwen aksepte","I accept the","Acepto la","Aceito a"],
 g_e_fill:["Entrez votre e-mail et votre mot de passe.","Mete imèl ou ak modpas ou.","Enter your email and password.","Escribe tu correo y contraseña.","Digite seu e-mail e senha."],
 g_e_name:["Entrez votre nom.","Mete non ou.","Enter your name.","Escribe tu nombre.","Digite seu nome."],
 g_e_pw:["Le mot de passe doit avoir au moins 6 caractères.","Modpas la dwe gen 6 karaktè omwen.","The password must have at least 6 characters.","La contraseña debe tener al menos 6 caracteres.","A senha deve ter pelo menos 6 caracteres."],
 g_e_agree:["Vous devez accepter la politique de confidentialité.","Ou dwe aksepte Politik konfidansyalite a.","You must accept the privacy policy.","Debes aceptar la política de privacidad.","Você deve aceitar a política de privacidade."],
 n_dash:["Accueil","Akèy","Home","Inicio","Início"],n_work:["Projets","Pwojè","Projects","Proyectos","Projetos"],n_video:["Vidéos","Videyo","Videos","Vídeos","Vídeos"],
 n_chat:["Messages","Mesaj","Messages","Mensajes","Mensagens"],n_space:["Espace","Espas","Workspace","Espacio","Espaço"],n_universe:["Univers","Univès","Universe","Universo","Universo"],
 n_search:["Recherche","Rechèch","Search","Buscar","Buscar"],n_profile:["Profil","Profil","Profile","Perfil","Perfil"],
 lang:["Langue","Lang","Language","Idioma","Idioma"],
 lang_note:["Votre langue est enregistrée dans votre compte. Certaines pages anciennes restent en créole pour le moment.","Lang ou sove nan kont ou. Kèk ansyen paj rete an kreyòl pou kounye a.","Your language is saved in your account. Some older pages are still in Creole for now.","Tu idioma se guarda en tu cuenta. Algunas páginas antiguas siguen en criollo por ahora.","Seu idioma é salvo na sua conta. Algumas páginas antigas ainda estão em crioulo por enquanto."],
 sp_title:["Espace de travail","Espas travay","Workspace","Espacio de trabajo","Espaço de trabalho"],
 sp_sub:["Votre espace personnel et vos équipes, avec leurs outils.","Espas pèsonèl ou ak ekip ou yo, ak zouti yo.","Your personal space and your teams, with their tools.","Tu espacio personal y tus equipos, con sus herramientas.","Seu espaço pessoal e suas equipes, com suas ferramentas."],
 sp_login:["Connectez-vous pour utiliser les espaces de travail.","Konekte pou itilize espas travay yo.","Sign in to use workspaces.","Inicia sesión para usar los espacios de trabajo.","Entre para usar os espaços de trabalho."],
 sp_personal:["Mon espace personnel","Espas pèsonèl mwen","My personal space","Mi espacio personal","Meu espaço pessoal"],
 sp_new_team:["Nouvelle équipe","Nouvo ekip","New team","Nuevo equipo","Nova equipe"],
 sp_join:["Rejoindre avec un code","Antre ak yon kòd","Join with a code","Unirse con un código","Entrar com um código"],
 sp_tools_all:["Tous les outils et leur statut","Tout zouti yo ak estati yo","All tools and their status","Todas las herramientas y su estado","Todas as ferramentas e seu status"],
 sp_team_manage:["Équipe, membres et code","Ekip, manm ak kòd","Team, members and code","Equipo, miembros y código","Equipe, membros e código"],
 sp_name_ph:["Nom de l'équipe","Non ekip la","Team name","Nombre del equipo","Nome da equipe"],
 sp_code_ph:["Code (ex. WS-ABC123)","Kòd (egz. WS-ABC123)","Code (e.g. WS-ABC123)","Código (p. ej. WS-ABC123)","Código (ex. WS-ABC123)"],
 create:["Créer","Kreye","Create","Crear","Criar"],join:["Rejoindre","Antre","Join","Unirse","Entrar"],
 t_doc:["Documents","Dokiman","Documents","Documentos","Documentos"],t_task:["Tâches","Tach","Tasks","Tareas","Tarefas"],t_file:["Fichiers","Fichye","Files","Archivos","Arquivos"],
 t_code:["Code","Kòd","Code","Código","Código"],t_note:["Notes","Nòt","Notes","Notas","Notas"],t_chat:["Chat","Chat","Chat","Chat","Chat"],
 new:["Nouveau","Nouvo","New","Nuevo","Novo"],empty:["Rien ici pour le moment.","Anyen isit la pou kounye a.","Nothing here yet.","Nada aquí por ahora.","Nada aqui por enquanto."],
 title:["Titre","Tit","Title","Título","Título"],save:["Enregistrer","Sove","Save","Guardar","Salvar"],back:["Retour","Retounen","Back","Volver","Voltar"],
 history:["Historique","Istwa","History","Historial","Histórico"],download:["Télécharger","Telechaje","Download","Descargar","Baixar"],
 import:["Importer","Enpòte","Import","Importar","Importar"],preview:["Aperçu","Previzyalize","Preview","Vista previa","Visualizar"],edit:["Éditer","Modifye","Edit","Editar","Editar"],
 del:["Supprimer","Efase","Delete","Eliminar","Excluir"],cancel:["Annuler","Anile","Cancel","Cancelar","Cancelar"],close:["Fermer","Fèmen","Close","Cerrar","Fechar"],
 st_unsaved:["Non enregistré","Pa sove","Not saved","Sin guardar","Não salvo"],st_saving:["Enregistrement...","Ap sove...","Saving...","Guardando...","Salvando..."],
 st_saved:["Enregistré sur le serveur","Sove sou sèvè a","Saved on the server","Guardado en el servidor","Salvo no servidor"],
 st_err:["Échec de l'enregistrement. Vos modifications restent ici.","Sove a echwe. Chanjman ou yo rete isit la.","Save failed. Your changes stay here.","Error al guardar. Tus cambios se quedan aquí.","Falha ao salvar. Suas alterações ficam aqui."],
 st_ro:["Lecture seule","Lekti sèlman","Read only","Solo lectura","Somente leitura"],
 conflict:["Quelqu'un d'autre a enregistré une version plus récente.","Yon lòt moun sove yon vèsyon pi resan.","Someone else saved a newer version.","Alguien guardó una versión más reciente.","Outra pessoa salvou uma versão mais recente."],
 take_server:["Prendre la version du serveur","Pran vèsyon sèvè a","Take the server version","Tomar la versión del servidor","Usar a versão do servidor"],
 keep_mine:["Garder la mienne","Kenbe pa m nan","Keep mine","Mantener la mía","Manter a minha"],
 newer:["Une version plus récente existe.","Gen yon vèsyon pi resan.","A newer version exists.","Hay una versión más reciente.","Existe uma versão mais recente."],
 reload:["Recharger","Rechaje","Reload","Recargar","Recarregar"],restore:["Restaurer","Restore","Restore","Restaurar","Restaurar"],
 version:["Version","Vèsyon","Version","Versión","Versão"],
 todo:["À faire","Pou fè","To do","Por hacer","A fazer"],doing:["En cours","Ap fèt","In progress","En curso","Em andamento"],done:["Terminé","Fini","Done","Hecho","Concluído"],
 task_desc:["Description","Deskripsyon","Description","Descripción","Descrição"],
 msg_ph:["Écrire un message...","Ekri yon mesaj...","Write a message...","Escribe un mensaje...","Escreva uma mensagem..."],send:["Envoyer","Voye","Send","Enviar","Enviar"],
 members:["Membres","Manm","Members","Miembros","Membros"],invite:["Code d'invitation","Kòd envitasyon","Invite code","Código de invitación","Código de convite"],
 no_code:["Aucun code actif","Pa gen kòd aktif","No active code","Sin código activo","Nenhum código ativo"],
 new_code:["Nouveau code","Nouvo kòd","New code","Nuevo código","Novo código"],revoke:["Révoquer le code","Revoke kòd la","Revoke code","Revocar código","Revogar código"],
 copy:["Copier","Kopye","Copy","Copiar","Copiar"],copied:["Copié","Kopye","Copied","Copiado","Copiado"],
 days:["Validité (jours, vide = sans limite)","Valabilite (jou, vid = san limit)","Valid for (days, empty = no limit)","Validez (días, vacío = sin límite)","Validade (dias, vazio = sem limite)"],
 maxm:["Nombre max. de membres","Kantite manm maksimòm","Max. members","Máx. de miembros","Máx. de membros"],
 leave:["Quitter l'équipe","Kite ekip la","Leave team","Salir del equipo","Sair da equipe"],del_ws:["Supprimer l'équipe","Efase ekip la","Delete team","Eliminar equipo","Excluir equipe"],
 remove:["Retirer","Retire","Remove","Quitar","Remover"],activity:["Activité récente","Aktivite resan","Recent activity","Actividad reciente","Atividade recente"],
 role:["Rôle","Wòl","Role","Rol","Função"],
 r_owner:["Propriétaire","Pwopriyetè","Owner","Propietario","Proprietário"],r_manager:["Chef de projet","Manadjè pwojè","Project manager","Jefe de proyecto","Gerente de projeto"],
 r_developer:["Développeur","Devlopè","Developer","Desarrollador","Desenvolvedor"],r_designer:["Designer","Designè","Designer","Diseñador","Designer"],
 r_security:["Analyste sécurité","Analis sekirite","Security analyst","Analista de seguridad","Analista de segurança"],r_researcher:["Chercheur","Chèchè","Researcher","Investigador","Pesquisador"],
 r_tester:["Testeur","Tèstè","Tester","Probador","Testador"],r_collaborator:["Collaborateur","Kolaboratè","Collaborator","Colaborador","Colaborador"],r_viewer:["Lecteur","Lektè","Viewer","Lector","Leitor"],
 s_avail:["Disponible","Disponib","Available","Disponible","Disponível"],s_dev:["En développement","An devlopman","In development","En desarrollo","Em desenvolvimento"],s_plan:["Planifié","Planifye","Planned","Planificado","Planejado"],
 tools_note:["Un outil « planifié » n'est pas encore utilisable. Seuls les outils « disponibles » fonctionnent.","Yon zouti « planifye » poko ka itilize. Sèlman zouti « disponib » yo mache.","A “planned” tool is not usable yet. Only “available” tools work.","Una herramienta «planificada» aún no se puede usar. Solo funcionan las «disponibles».","Uma ferramenta “planejada” ainda não pode ser usada. Só as “disponíveis” funcionam."],
 e_generic:["Une erreur est survenue.","Gen yon erè.","Something went wrong.","Ocurrió un error.","Ocorreu um erro."],
 e_sql:["Exécutez d'abord le SQL 14 dans Supabase.","Kouri SQL 14 la nan Supabase dabò.","Run SQL 14 in Supabase first.","Ejecuta primero el SQL 14 en Supabase.","Execute primeiro o SQL 14 no Supabase."],
 joined:["Vous avez rejoint l'équipe.","Ou antre nan ekip la.","You joined the team.","Te uniste al equipo.","Você entrou na equipe."],
 conf_del:["Supprimer définitivement ?","Efase pou toutbon?","Delete permanently?","¿Eliminar definitivamente?","Excluir permanentemente?"],
 you:["Vous","Ou","You","Tú","Você"]
};
let cur="ht";
function pick(){try{const s=localStorage.getItem("lunaxLang");if(s&&D.g_in[LANGS.findIndex(l=>l[0]===s)])return s}catch(e){}
 return "ht"}
cur=pick();
function T(k){const a=D[k];if(!a)return k;const i=LANGS.findIndex(l=>l[0]===cur);return a[i]||a[1]||k}
function apply(root){
 (root||document).querySelectorAll("[data-t]").forEach(e=>{e.textContent=T(e.dataset.t)});
 (root||document).querySelectorAll("[data-tp]").forEach(e=>{e.placeholder=T(e.dataset.tp)});
 (root||document).querySelectorAll("[data-ta]").forEach(e=>{const v=T(e.dataset.ta);e.setAttribute("aria-label",v);e.title=v});
}
function setLang(l,persist){
 if(!LANGS.some(x=>x[0]===l))return;cur=l;document.documentElement.lang=l;
 try{localStorage.setItem("lunaxLang",l)}catch(e){}
 apply();
 document.querySelectorAll(".langsel").forEach(s=>s.value=l);
 if(typeof gSet==="function"&&typeof gMode!=="undefined")gSet(gMode);
 const eye=document.getElementById("gEye"),pw=document.getElementById("gPass");if(eye&&pw)eye.textContent=T(pw.type==="password"?"g_show":"g_hide");
 if(persist&&typeof sb!=="undefined"&&sb&&typeof user!=="undefined"&&user){try{sb.auth.updateUser({data:{lang:l}})}catch(e){}}
 document.dispatchEvent(new CustomEvent("lunax-lang",{detail:l}));
}
function langSelect(){const s=document.createElement("select");s.className="langsel";s.setAttribute("aria-label","Language");
 LANGS.forEach(([c,n])=>{const o=document.createElement("option");o.value=c;o.textContent=n;s.appendChild(o)});s.value=cur;
 s.onchange=()=>setLang(s.value,true);return s}
function extend(o){Object.keys(o).forEach(k=>{D[k]=o[k]})}
window.LX={T,setLang,langSelect,apply,extend,LANGS,get lang(){return cur}};

document.addEventListener("DOMContentLoaded",()=>{const g=document.getElementById("gLang");if(g)g.appendChild(langSelect());document.documentElement.lang=cur;apply()});
})();
