# LUNAX X-CORE V21

Aplikasyon pou travay, pwojè, videyo, chat, apèl vwa/videyo ak peman an sekirite (eskwo). Yon sèl fichye `index.html` + Supabase.

## Sa ki nan dosye a

| Dosye | Wòl |
|---|---|
| `index.html` | Aplikasyon an (se sa Vercel/Netlify sèvi) |
| `vercel.json` | Règ Vercel (sekirite, pèmisyon mikwo/kamera) |
| `supabase/moso_piti/` | SQL an ti moso (pou kole sou telefòn) |
| `supabase/00_TOUT_SAN_YON_SEL_FICHYE.sql` | Tout SQL nan yon sèl fichye (pou òdinatè) |
| `supabase/01_...` rive `12_...` | SQL pa seksyon |
| `supabase/functions/lunax-ai` | Fonksyon AI (bezwen `ANTHROPIC_API_KEY`) |
| `supabase/functions/lunax-pay` | Peman PayPal + MonCash |

## 1. Supabase (baz done)
1. Kreye yon pwojè sou supabase.com.
2. Authentication > Sign In / Providers: Email aktive. Pou tès, dezaktive "Confirm email".
3. SQL Editor: kouri `moso_piti/moso_01` rive dènye moso a (kantite a ekri nan non fichye a), youn apre lòt, nan lòd. Chak fwa: kole, peze Run, tann "Success".
4. Settings > API Keys: kopye **Publishable key** (`sb_publishable_...`) ak **Project URL**.
   Pa janm mete kle `sb_secret_` oswa `service_role` nan `index.html`.
5. Nan `index.html`, chache `LUNAX_CONFIG` epi ranplase `SUPABASE_URL` ak `SUPABASE_ANON_KEY`.
6. Pou fè kont ou admin: kreye kont ou nan aplikasyon an, epi nan SQL Editor kouri:
   `insert into public.admins(user_id) select id from auth.users where email = 'IMEL-OU@gmail.com';`

## 2. GitHub
1. github.com > New repository > non: `lunax-x-core` > Create.
2. Add file > Upload files: chwazi tout sa ki nan dosye a (`index.html`, `vercel.json`, `README.md`, `.gitignore`, dosye `supabase` ak `assets`) > Commit changes.
   Sou telefòn, ou ka voye fichye yo youn pa youn si dosye yo pa pase.

## 3. Vercel
1. vercel.com > Add New > Project > Import repo `lunax-x-core`.
2. Framework Preset: **Other**. Pa gen build command, pa gen output directory. Peze Deploy.
3. Chak fwa ou chanje `index.html` sou GitHub, Vercel redeplwaye otomatikman.
4. Apre deplwaman, kopye adrès `https://...vercel.app` la; w ap bezwen l pou peman (APP_URL).
Apèl vwa/videyo bezwen HTTPS: Vercel ak Netlify ban ou li otomatikman.

## 4. Fonksyon Supabase (AI ak peman)
Edge Functions > Deploy a new function > Via Editor. Non egzat: `lunax-ai` ak `lunax-pay`. Kole kòd `index.ts` yo.
Secrets (Edge Functions > Secrets):
- `lunax-ai`: `ANTHROPIC_API_KEY`
- `lunax-pay`: `APP_URL`, `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET`, `PAYPAL_ENV` (sandbox/live), `MONCASH_CLIENT_ID`, `MONCASH_SECRET`, `MONCASH_ENV` (sandbox/live)

## ID Luna (konekte tout aplikasyon Luna X yo)
- Chak moun resevwa yon **ID Luna** otomatikman (egzanp `LX-7K3M9Q`). Li pa chanje, menm si moun nan chanje non.
- Chak gwoup resevwa yon **kòd gwoup** (egzanp `GW-4F8T2N`). Moun antre ak li.
- Lòt aplikasyon Luna X yo itilize **menm pwojè Supabase a**: yo li menm tab `profiles` la. Yo kapab verifye yon ID ak `rpc('luna_lookup', {p_id:'LX-...'})`, ki retounen sèlman ID ak non piblik.

## Apèl vwa ak videyo
- Mache nan diskisyon prive (1 moun), dirèkteman nan aplikasyon an (WebRTC + Supabase Realtime).
- Mache si de moun yo gen aplikasyon an louvri (premye plan oswa background). Si aplikasyon an fèmen nèt, pa gen sonnen (sa bezwen notifikasyon push).
- Gwoup: yon lyen Jitsi Meet.
- Rezo difisil (kèk rezo mobil): ajoute yon sèvè TURN nan `LUNAX_CONFIG.ICE_SERVERS`
  egzanp `[{urls:"turn:SERVE:3478",username:"...",credential:"..."}]`.

## Limit ki dwe konnen
- Peman PayPal/MonCash mande kle ou yo ak deplwaman `lunax-pay`. Peman travayè yo fèt manyèlman (admin make l peye).
- Pa gen sèvis push: notifikasyon mache sèlman lè aplikasyon an louvri.

## Notifikasyon push (mache menm lè aplikasyon an fèmen)
Opsyonèl. San sa, notifikasyon yo mache sèlman lè aplikasyon an louvri.
1. Jenere kle VAPID (yon sèl fwa, sou òdinatè oswa sou yon sit ki jenere VAPID): `npx web-push generate-vapid-keys`. Ou jwenn yon kle piblik ak yon kle prive.
2. Supabase > Edge Functions > Secrets: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (egzanp `mailto:ou@gmail.com`), `PUSH_WEBHOOK_SECRET` (yon tèks long ou envante).
3. Deplwaye fonksyon `lunax-push` (kòd la nan `supabase/functions/lunax-push/index.ts`).
4. Supabase > Integrations > Database Webhooks > Create: tab `public.chat_messages`, evènman Insert, tip Edge Function `lunax-push`, ajoute header `x-webhook-secret` ak menm valè `PUSH_WEBHOOK_SECRET` la.
5. Nan `index.html`, nan `LUNAX_CONFIG`, mete kle **piblik** la nan `VAPID_PUBLIC_KEY:"..."`. Pa janm mete kle prive a la.
6. `sw.js` dwe rete nan rasin sit la (kote `index.html` ye). Kont chak moun: Pwofil > "Aktive notifikasyon push".
Sou iPhone, push mande pou aplikasyon an ajoute sou ekran dakèy (Add to Home Screen).


## V22 (nouvo)
- Fichye nouvo: `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`, `privacy.html`, `sw.js`.
- SQL: kouri `supabase/13_denye_fwa_efase_kont.sql` (dènye fwa an liy + efase kont).
- Modpas bliye: Supabase > Authentication > URL Configuration: mete Site URL = lyen Vercel ou, epi ajoute l nan Redirect URLs.
- Imèl Supabase gratis gen limit kantite pa è; imèl ka tonbe nan spam.
- Splash/ikòn: sou Android, dezinstale epi re-ajoute aplikasyon an sou ekran dakèy pou w wè nouvo koulè a.


## V23 (nouvo): Espas travay
- Fichye nouvo: `i18n.js` (5 lang), `espas.js` (modil Espas travay).
- SQL: kouri 4 fichye `14_espas_1_baz`, `14_espas_2_ekip`, `14_espas_3_kod_wol`, `14_espas_4_zouti` nan lòd la.
- Espas pèsonèl (prive) + ekip ak kòd envitasyon (WS-XXXXXX), wòl, 6 zouti: Dokiman, Tach (Kanban), Fichye (tèks), Kòd (HTML/CSS/JS + previzyalizasyon izole), Nòt, Chat ekip.
- Sove ak vèsyon + deteksyon konfli. Pa gen kursè an tan reyèl (CRDT) ankò.
- Lang: FR, KR, EN, ES, PT (login, nav, Espas, paramèt). Lòt ansyen paj yo rete an kreyòl pou kounye a.

- `i18n_pages.js`: tradui rès paj yo (Akèy, Pwojè, Videyo, Mesaj, Profil...) an FR/EN/ES/PT. Li tradui tèks fiks yo ak mesaj ki egzat nan diksyonè a. Fraz dinamik ki gen chif/non andedan yo ka rete an kreyòl.

## V24: Marketplace (MÒD TEST)
- Fichye nouvo: `market.js`. SQL: `15_mache_1_baz`, `15_mache_2_fonksyon`.
- Lajan an fiktif: pa gen vrè peman. Estati kòmand: PENDING, PAYMENT_PROCESSING, PAID, FULFILLED, CANCELLED, REFUND_PENDING, REFUNDED, DISPUTED. Frè platfòm 8 % (tès).
- Kontni livre a sèlman vizib pou achtè ki gen kòmand livre (RLS). Avi verifye sèlman pou achtè.

## V25: 6 zouti nouvo nan Espas
- Fichye nouvo: `tools.js`. SQL: `16_zouti_nouvo.sql`.
- Data Studio (CSV, estatistik, grafik), Bidjè, Kliyan (CRM), Jounal (analiz log defansif), Kalandriye kontni, API Tester.
