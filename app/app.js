"use strict";
const APP_VERSION = "1.0.2";
const PUBLIC_KEY_B64 = "A40zgH36jDxUFIWoetNfMsoe3JKRznJwtTxvKiNnVTg="; // chave PÚBLICA Ed25519, mesma do PC
const CAPTION_LANGS = [["pt","Português"],["en","English"],["es","Español"],["fr","Français"],["de","Deutsch"],
  ["hi","हिन्दी"],["it","Italiano"],["zh","中文"],["ja","日本語"],["ar","العربية"]];
const STYLES = [
  {id:"tiktok_amarelo",nome:"TikTok Amarelo",free:true,fg:"#ffe600",bg:"rgba(0,0,0,.55)"},
  {id:"destaque_verde",nome:"Destaque Verde",free:true,fg:"#39ff6a",bg:"rgba(0,0,0,.55)"},
  {id:"palavra_por_palavra",nome:"Palavra por Palavra ⭐PRO",free:false,fg:"#ffffff",bg:"rgba(0,0,0,.65)"},
  {id:"branco_limpo",nome:"Branco Limpo ⭐PRO",free:false,fg:"#ffffff",bg:"rgba(0,0,0,.45)"}];
const I18N = {
pt:{tagline:"Corta e cria no celular, sem mensalidade",cortesDesc:"Corta vídeo e escolhe legenda, idioma e tags",conteudoDesc:"Imagens viram vídeo com legenda",proDesc:"Sem logo, todos os estilos. Mesma chave do PC",pcFunnel:"Quer tudo sem limite? Baixe o LE.FIND completo no PC: lefindapp.com",pickVideo:"📹 Escolher vídeo",start:"Começo (s)",end:"Fim (s)",caption:"Legenda do corte",style:"Estilo de legenda",language:"Idioma",tags:"Tags",makeClip:"✂️ Fazer o corte",pickImages:"🖼️ Escolher imagens",story:"Sua história (uma frase por linha)",seconds:"Segundos por imagem",makeVideo:"🎬 Transformar em vídeo",keyLabel:"Chave PRO (a mesma do PC)",activate:"Ativar PRO",getPro:"Quero o PRO no PC",install:"📲 Instalar o LE.FIND no celular",update:"Tem versão nova do app:",welcomeTitle:"Ei! Eu sou a Lele 🐝",welcomeText:"Em poucos minutos você sai daqui com seu primeiro vídeo pronto. Sem cadastro. O celular é rápido e leve — a máquina completa é no PC.",startBtn:"Começar",skipBtn:"Já conheço",share:"Compartilhar",download:"Baixar vídeo",proOn:"⭐ PRO ativo até ",proOff:"Plano grátis: logo nos vídeos e 2 estilos de legenda.",needVideo:"Escolha um vídeo primeiro.",needImages:"Escolha pelo menos 1 imagem e escreva a história.",badRange:"Confira começo e fim do corte.",stylePro:"Esse estilo é do PRO. Ative a chave ou use um estilo grátis.",keyBad:"Chave não confere. Copie a chave inteira do PC.",keyExpired:"Essa chave expirou em ",keyOk:"⭐ PRO ativado! Sem logo até ",noCrypto:"Este aparelho não confere a chave aqui. Use o PRO no PC por enquanto.",rendering:"Gerando vídeo no seu celular..."},
en:{tagline:"Cut and create on your phone, no monthly fee",cortesDesc:"Cut video, pick captions, language and tags",conteudoDesc:"Images become captioned video",proDesc:"No logo, all styles. Same key as PC",pcFunnel:"Want it all, unlimited? Get full LE.FIND on PC: lefindapp.com",pickVideo:"📹 Pick a video",start:"Start (s)",end:"End (s)",caption:"Clip caption",style:"Caption style",language:"Language",tags:"Tags",makeClip:"✂️ Make the clip",pickImages:"🖼️ Pick images",story:"Your story (one sentence per line)",seconds:"Seconds per image",makeVideo:"🎬 Turn into video",keyLabel:"PRO key (same as PC)",activate:"Activate PRO",getPro:"Get PRO on PC",install:"📲 Install LE.FIND on this phone",update:"New app version available:",welcomeTitle:"Hi! I'm Lele 🐝",welcomeText:"In a few minutes you leave with your first finished video. No signup. The phone is fast and light — the full machine is on PC.",startBtn:"Start",skipBtn:"I know it",share:"Share",download:"Download video",proOn:"⭐ PRO active until ",proOff:"Free plan: logo on videos and 2 caption styles.",needVideo:"Pick a video first.",needImages:"Pick at least 1 image and write the story.",badRange:"Check clip start and end.",stylePro:"That style is PRO. Activate your key or use a free style.",keyBad:"Key doesn't check out. Copy the full key from PC.",keyExpired:"That key expired on ",keyOk:"⭐ PRO activated! No logo until ",noCrypto:"This device can't verify the key here. Use PRO on PC for now.",rendering:"Rendering video on your phone..."},
es:{tagline:"Corta y crea en el celular, sin mensualidad",cortesDesc:"Corta video y elige subtítulos, idioma y tags",conteudoDesc:"Imágenes se vuelven video con subtítulos",proDesc:"Sin logo, todos los estilos. Misma clave del PC",pcFunnel:"¿Quieres todo sin límite? Descarga LE.FIND completo en PC: lefindapp.com",pickVideo:"📹 Elegir video",start:"Inicio (s)",end:"Fin (s)",caption:"Subtítulo del corte",style:"Estilo de subtítulo",language:"Idioma",tags:"Tags",makeClip:"✂️ Hacer el corte",pickImages:"🖼️ Elegir imágenes",story:"Tu historia (una frase por línea)",seconds:"Segundos por imagen",makeVideo:"🎬 Convertir en video",keyLabel:"Clave PRO (la misma del PC)",activate:"Activar PRO",getPro:"Quiero el PRO en PC",install:"📲 Instalar LE.FIND en el celular",update:"Hay versión nueva de la app:",welcomeTitle:"¡Hola! Soy Lele 🐝",welcomeText:"En pocos minutos sales con tu primer video listo. Sin registro. El celular es rápido y ligero — la máquina completa está en PC.",startBtn:"Empezar",skipBtn:"Ya lo conozco",share:"Compartir",download:"Descargar video",proOn:"⭐ PRO activo hasta ",proOff:"Plan gratis: logo en los videos y 2 estilos.",needVideo:"Elige un video primero.",needImages:"Elige al menos 1 imagen y escribe la historia.",badRange:"Revisa inicio y fin del corte.",stylePro:"Ese estilo es PRO. Activa la clave o usa un estilo gratis.",keyBad:"La clave no coincide. Copia la clave completa del PC.",keyExpired:"Esa clave venció el ",keyOk:"⭐ ¡PRO activado! Sin logo hasta ",noCrypto:"Este aparato no verifica la clave aquí. Usa el PRO en PC por ahora.",rendering:"Generando video en tu celular..."},
fr:{tagline:"Coupez et créez sur le téléphone, sans abonnement",cortesDesc:"Coupez, choisissez sous-titres, langue et tags",conteudoDesc:"Les images deviennent vidéo sous-titrée",proDesc:"Sans logo, tous les styles. Même clé que PC",pcFunnel:"Tout, sans limite ? LE.FIND complet sur PC : lefindapp.com",pickVideo:"📹 Choisir une vidéo",start:"Début (s)",end:"Fin (s)",caption:"Sous-titre du clip",style:"Style de sous-titre",language:"Langue",tags:"Tags",makeClip:"✂️ Faire le clip",pickImages:"🖼️ Choisir des images",story:"Votre histoire (une phrase par ligne)",seconds:"Secondes par image",makeVideo:"🎬 Transformer en vidéo",keyLabel:"Clé PRO (même que PC)",activate:"Activer PRO",getPro:"Je veux le PRO sur PC",install:"📲 Installer LE.FIND",update:"Nouvelle version :",welcomeTitle:"Salut ! Je suis Lele 🐝",welcomeText:"En quelques minutes, votre première vidéo est prête. Sans inscription. Le téléphone est léger — la machine complète est sur PC.",startBtn:"Commencer",skipBtn:"Je connais",share:"Partager",download:"Télécharger",proOn:"⭐ PRO actif jusqu'au ",proOff:"Gratuit : logo sur les vidéos et 2 styles.",needVideo:"Choisissez d'abord une vidéo.",needImages:"Choisissez au moins 1 image et écrivez l'histoire.",badRange:"Vérifiez début et fin.",stylePro:"Style PRO. Activez la clé ou utilisez un style gratuit.",keyBad:"Clé invalide. Copiez la clé complète du PC.",keyExpired:"Clé expirée le ",keyOk:"⭐ PRO activé ! Sans logo jusqu'au ",noCrypto:"Cet appareil ne vérifie pas la clé ici. Utilisez le PRO sur PC.",rendering:"Génération sur votre téléphone..."},
de:{tagline:"Schneiden und erstellen am Handy, ohne Abo",cortesDesc:"Video schneiden, Untertitel, Sprache und Tags wählen",conteudoDesc:"Bilder werden Video mit Untertiteln",proDesc:"Ohne Logo, alle Stile. Gleicher Schlüssel wie PC",pcFunnel:"Alles unbegrenzt? LE.FIND komplett am PC: lefindapp.com",pickVideo:"📹 Video wählen",start:"Start (s)",end:"Ende (s)",caption:"Untertitel des Clips",style:"Untertitel-Stil",language:"Sprache",tags:"Tags",makeClip:"✂️ Clip machen",pickImages:"🖼️ Bilder wählen",story:"Deine Geschichte (ein Satz pro Zeile)",seconds:"Sekunden pro Bild",makeVideo:"🎬 Video erstellen",keyLabel:"PRO-Schlüssel (wie am PC)",activate:"PRO aktivieren",getPro:"PRO am PC holen",install:"📲 LE.FIND installieren",update:"Neue App-Version:",welcomeTitle:"Hallo! Ich bin Lele 🐝",welcomeText:"In wenigen Minuten ist dein erstes Video fertig. Ohne Anmeldung. Das Handy ist leicht — die volle Maschine ist am PC.",startBtn:"Starten",skipBtn:"Kenne ich",share:"Teilen",download:"Video laden",proOn:"⭐ PRO aktiv bis ",proOff:"Gratis: Logo in Videos und 2 Stile.",needVideo:"Wähle zuerst ein Video.",needImages:"Mindestens 1 Bild wählen und Geschichte schreiben.",badRange:"Start und Ende prüfen.",stylePro:"Dieser Stil ist PRO. Schlüssel aktivieren oder Gratis-Stil nutzen.",keyBad:"Schlüssel stimmt nicht. Ganzen Schlüssel vom PC kopieren.",keyExpired:"Schlüssel abgelaufen am ",keyOk:"⭐ PRO aktiviert! Ohne Logo bis ",noCrypto:"Dieses Gerät prüft den Schlüssel hier nicht. PRO am PC nutzen.",rendering:"Video wird am Handy erstellt..."}};

Object.assign(I18N.pt,{back:"← Voltar",overlay:"Texto escrito no vídeo (opcional)",overlayPh:"Ex.: Segue meu canal",previewLabel:"Como a legenda vai ficar:",exampleCaption:"Sua legenda aqui"});
Object.assign(I18N.en,{back:"← Back",overlay:"Text written on the video (optional)",overlayPh:"E.g.: Follow my channel",previewLabel:"How the caption will look:",exampleCaption:"Your caption here"});
Object.assign(I18N.es,{back:"← Volver",overlay:"Texto escrito en el video (opcional)",overlayPh:"Ej.: Sigue mi canal",previewLabel:"Así se verá el subtítulo:",exampleCaption:"Tu subtítulo aquí"});
Object.assign(I18N.fr,{back:"← Retour",overlay:"Texte écrit sur la vidéo (optionnel)",overlayPh:"Ex. : Suis ma chaîne",previewLabel:"Aperçu du sous-titre :",exampleCaption:"Votre sous-titre ici"});
Object.assign(I18N.de,{back:"← Zurück",overlay:"Text im Video (optional)",overlayPh:"Z. B.: Folge meinem Kanal",previewLabel:"So sieht der Untertitel aus:",exampleCaption:"Dein Untertitel hier"});

Object.assign(I18N.pt,{overlayPh:"Digite seu texto. Ex.: Segue meu canal",posCaption:"Posição da legenda",posOverlay:"Posição do texto",posTop:"Topo",posMiddle:"Meio",posBottom:"Embaixo"});
Object.assign(I18N.en,{overlayPh:"Type your text. E.g.: Follow my channel",posCaption:"Caption position",posOverlay:"Text position",posTop:"Top",posMiddle:"Middle",posBottom:"Bottom"});
Object.assign(I18N.es,{overlayPh:"Escribe tu texto. Ej.: Sigue mi canal",posCaption:"Posición del subtítulo",posOverlay:"Posición del texto",posTop:"Arriba",posMiddle:"Medio",posBottom:"Abajo"});
Object.assign(I18N.fr,{overlayPh:"Écris ton texte. Ex. : Suis ma chaîne",posCaption:"Position du sous-titre",posOverlay:"Position du texte",posTop:"Haut",posMiddle:"Milieu",posBottom:"Bas"});
Object.assign(I18N.de,{overlayPh:"Text eingeben. Z. B.: Folge meinem Kanal",posCaption:"Untertitel-Position",posOverlay:"Text-Position",posTop:"Oben",posMiddle:"Mitte",posBottom:"Unten"});
Object.assign(I18N.pt,{versionLabel:"Versão"});
Object.assign(I18N.en,{versionLabel:"Version"});
Object.assign(I18N.es,{versionLabel:"Versión"});
Object.assign(I18N.fr,{versionLabel:"Version"});
Object.assign(I18N.de,{versionLabel:"Version"});
// ---------- pure logic (tested in Node) ----------
function base32Decode(s){const A="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";let bits=0,val=0,out=[];
  for(const ch of s){const i=A.indexOf(ch);if(i<0)continue;val=(val<<5)|i;bits+=5;
    if(bits>=8){out.push((val>>>(bits-8))&255);bits-=8;}}return new Uint8Array(out);}
function parseKey(text){const t=String(text||"").replace(/\s+/g,"").toUpperCase();const i=t.indexOf("LC1");
  if(i<0)return null;let letras="";for(const ch of t.slice(i+3)){if(ch==="-")continue;
    if(!"ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".includes(ch))break;letras+=ch;}
  if(letras.length<135)return null;const bruto=base32Decode(letras.slice(0,135));
  if(bruto.length<84)return null;const p=bruto.slice(0,20),sig=bruto.slice(20,84);
  const dv=new DataView(p.buffer,p.byteOffset,20);
  const emitida=new Date(Date.UTC(2024,0,1)+dv.getUint16(1)*864e5);
  const expira=new Date(emitida.getTime()+dv.getUint16(3)*864e5);
  return {payload:p,assinatura:sig,versao:p[0],emitida,expira};}
async function verifyKey(text,publicKeyBytes){
  const k=parseKey(text);if(!k||k.versao!==1)return{ok:false,reason:"bad"};
  try{const key=await crypto.subtle.importKey("raw",publicKeyBytes,{name:"Ed25519"},false,["verify"]);
    const ok=await crypto.subtle.verify({name:"Ed25519"},key,k.assinatura,k.payload);
    if(!ok)return{ok:false,reason:"bad"};
    if(Date.now()>k.expira.getTime())return{ok:false,reason:"expired",expira:k.expira};
    return{ok:true,expira:k.expira};}
  catch(e){return{ok:false,reason:"nocrypto"};}}
function cropCover(sw,sh,dw,dh){const s=Math.max(dw/sw,dh/sh);const w=dw/s,h=dh/s;
  return{x:(sw-w)/2,y:(sh-h)/2,w,h};}
function wrapText(ctx,text,maxW){const words=String(text||"").split(/\s+/).filter(Boolean);const lines=[];let line="";
  for(const w of words){const t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;}
  if(line)lines.push(line);return lines.slice(0,4);}
function isPro(){try{const e=localStorage.getItem("lefind-pro-expira");
  return !!e&&Date.now()<new Date(e).getTime();}catch(_){return false;}}
if(typeof module!=="undefined")module.exports={I18N,STYLES,CAPTION_LANGS,base32Decode,parseKey,verifyKey,cropCover,wrapText,APP_VERSION};

// ---------- browser app ----------
if(typeof document!=="undefined"){
const $=id=>document.getElementById(id);
let lang=localStorage.getItem("lefind-lang")||(navigator.language||"pt").slice(0,2);
if(!I18N[lang])lang="pt";
const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.pt[k]||k;
function applyLang(){$("uiLang").value=lang;document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>el.placeholder=t(el.dataset.i18nPh));
  if(typeof refreshPreviews==="function")refreshPreviews();
  localStorage.setItem("lefind-lang",lang);const av=$("appVersion");if(av)av.textContent=t("versionLabel")+" "+APP_VERSION;proStatus();}
function fillSelects(){for(const id of["cutLang","storyLang"]){const s=$(id);s.innerHTML="";
    for(const[c,n]of CAPTION_LANGS){const o=document.createElement("option");o.value=c;o.textContent=n;s.appendChild(o);}
    s.value=lang;}
  for(const id of["cutStyle","storyStyle"]){const s=$(id);s.innerHTML="";
    for(const st of STYLES){const o=document.createElement("option");o.value=st.id;o.textContent=st.nome;s.appendChild(o);}}
  for(const[id,def]of[["cutCaptionPos","bottom"],["storyCaptionPos","bottom"],["cutOverlayPos","top"],["storyOverlayPos","top"]]){
    const s=$(id),prev=s.value||def;s.innerHTML="";
    for(const v of["top","middle","bottom"]){const o=document.createElement("option");
      o.value=v;o.textContent=t(v==="top"?"posTop":v==="middle"?"posMiddle":"posBottom");s.appendChild(o);}
    s.value=prev;}}
function show(id){for(const s of["screenHome","screenCortes","screenConteudo","screenPro"])
  $(s).classList.toggle("hidden",s!==id);window.scrollTo(0,0);}
$("goCortes").onclick=()=>show("screenCortes");$("goConteudo").onclick=()=>show("screenConteudo");
$("goPro").onclick=()=>show("screenPro");
document.querySelectorAll("[data-back]").forEach(b=>b.onclick=()=>show("screenHome"));
$("uiLang").onchange=e=>{lang=e.target.value;applyLang();fillSelects();};
if(!localStorage.getItem("lefind-onboarding"))$("onboarding").classList.remove("hidden");
const closeOb=()=>{localStorage.setItem("lefind-onboarding","1");$("onboarding").classList.add("hidden");};
$("obStart").onclick=closeOb;$("obSkip").onclick=closeOb;
let deferredInstall=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("installBtn").classList.remove("hidden");});
$("installBtn").onclick=async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;
  $("installBtn").classList.add("hidden");}};
fetch("version.json",{cache:"no-store"}).then(r=>r.json()).then(v=>{if(v.version&&v.version!==APP_VERSION)
  $("updateBanner").classList.remove("hidden");}).catch(()=>{});
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});

function proStatus(){$("proStatus").textContent=isPro()?
  t("proOn")+new Date(localStorage.getItem("lefind-pro-expira")).toLocaleDateString():t("proOff");}
$("activatePro").onclick=async()=>{
  const pub=Uint8Array.from(atob(PUBLIC_KEY_B64),c=>c.charCodeAt(0));
  const r=await verifyKey($("proKey").value,pub);
  if(r.ok){localStorage.setItem("lefind-pro-expira",r.expira.toISOString());
    alert(t("keyOk")+r.expira.toLocaleDateString());proStatus();}
  else alert(r.reason==="expired"?t("keyExpired")+r.expira.toLocaleDateString():
    r.reason==="nocrypto"?t("noCrypto"):t("keyBad"));};

const beeImg=new Image();beeImg.src="lele.png";
function drawCaption(ctx,text,styleId,pos){
  const st=STYLES.find(s=>s.id===styleId)||STYLES[0];
  ctx.font="bold 54px system-ui,Arial";ctx.textAlign="center";
  const lines=wrapText(ctx,text,640);
  const y0=pos==="top"?230:pos==="middle"?640-(lines.length*66)/2+52:1280-150-lines.length*66;
  lines.forEach((line,i)=>{const w=ctx.measureText(line).width+36;
    ctx.fillStyle=st.bg;ctx.fillRect(360-w/2,y0+i*66-52,w,64);
    ctx.fillStyle=st.fg;ctx.fillText(line,360,y0+i*66);});
  if(!isPro()){ctx.globalAlpha=.92;ctx.drawImage(beeImg,24,24,92,92);ctx.globalAlpha=1;
    ctx.font="bold 30px system-ui,Arial";ctx.textAlign="left";ctx.fillStyle="#ffd23f";
    ctx.fillText("lefindapp.com",126,84);}}
function drawOverlay(ctx,text,pos){
  const txt=String(text||"").trim();if(!txt)return;
  ctx.font="900 46px system-ui,Arial";ctx.textAlign="center";
  const lines=wrapText(ctx,txt,600).slice(0,2);
  const baseY=pos==="middle"?590:pos==="bottom"?1060:118;
  lines.forEach((line,i)=>{const w=ctx.measureText(line).width+44;
    ctx.fillStyle="rgba(0,0,0,.65)";
    if(ctx.roundRect){ctx.beginPath();ctx.roundRect(360-w/2,baseY+i*62,w,58,29);ctx.fill();}
    else ctx.fillRect(360-w/2,baseY+i*62,w,58);
    ctx.fillStyle="#ffffff";ctx.fillText(line,360,baseY+42+i*62);});}
function renderPreview(boxId,styleId,captionText,overlayText,captionPos,overlayPos){
  const box=$(boxId);if(!box)return;
  const st=STYLES.find(x=>x.id===styleId)||STYLES[0];
  const text=String(captionText||"").trim()||t("exampleCaption");
  box.innerHTML="";
  const ov=String(overlayText||"").trim();
  if(ov){const d=document.createElement("div");d.className="pvOverlay";d.textContent=ov;
    if(overlayPos==="middle"){d.style.top="50%";d.style.transform="translate(-50%,-50%)";}
    else if(overlayPos==="bottom"){d.style.top="auto";d.style.bottom="12px";}
    box.appendChild(d);}
  if(!st.free&&!isPro()){const l=document.createElement("div");l.className="pvLock";l.textContent="🔒 PRO";box.appendChild(l);}
  const cap=document.createElement("div");cap.className="pvCaption";
  cap.style.color=st.fg;cap.style.background=st.bg;
  if(captionPos==="top"){cap.style.bottom="auto";cap.style.top="12px";}
  else if(captionPos==="middle"){cap.style.bottom="auto";cap.style.top="50%";cap.style.transform="translate(-50%,-50%)";}
  if(st.id==="palavra_por_palavra"){
    text.split(/\s+/).slice(0,6).forEach((w,i)=>{
      const sp=document.createElement("span");sp.textContent=w;
      if(i===1)sp.className="hl";else if(i>1)sp.style.opacity=".55";
      cap.appendChild(sp);cap.appendChild(document.createTextNode(" "));});
  }else cap.textContent=text;
  box.appendChild(cap);}
function refreshPreviews(){
  renderPreview("cutPreview",$("cutStyle").value,$("cutCaption").value,$("cutOverlay").value,$("cutCaptionPos").value,$("cutOverlayPos").value);
  const firstLine=($("storyText").value.split("\n").find(x=>x.trim())||"");
  renderPreview("storyPreview",$("storyStyle").value,firstLine,$("storyOverlay").value,$("storyCaptionPos").value,$("storyOverlayPos").value);}
for(const id of["cutStyle","cutCaption","cutOverlay","cutCaptionPos","cutOverlayPos","storyStyle","storyText","storyOverlay","storyCaptionPos","storyOverlayPos"])
  $(id).addEventListener("input",refreshPreviews);
function recorderFor(canvas,withAudioFrom){
  const stream=canvas.captureStream(30);
  if(withAudioFrom&&withAudioFrom.captureStream){try{
    const vs=withAudioFrom.captureStream();
    vs.getAudioTracks().forEach(tr=>stream.addTrack(tr));}catch(_){}}
  const mime=["video/mp4","video/webm;codecs=vp9,opus","video/webm"]
    .find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||"";
  const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:6e6}:undefined);
  const chunks=[];rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
  const done=new Promise(res=>rec.onstop=()=>res(new Blob(chunks,{type:rec.mimeType||"video/webm"})));
  return{rec,done};}
function showResult(boxId,blob,tags){
  const box=$(boxId);box.classList.remove("hidden");box.innerHTML="";
  const url=URL.createObjectURL(blob);const v=document.createElement("video");
  v.src=url;v.controls=true;v.playsInline=true;box.appendChild(v);
  const ext=blob.type.includes("mp4")?"mp4":"webm";
  const row=document.createElement("div");row.className="row";
  const dl=document.createElement("button");dl.textContent="⬇️ "+t("download");
  dl.onclick=()=>{const a=document.createElement("a");a.href=url;a.download="lefind."+ext;a.click();};
  const sh=document.createElement("button");sh.textContent="📤 "+t("share");
  sh.onclick=async()=>{const file=new File([blob],"lefind."+ext,{type:blob.type});
    const data={files:[file],text:(tags||"")+" lefindapp.com"};
    if(navigator.canShare&&navigator.canShare(data))await navigator.share(data).catch(()=>{});
    else dl.click();};
  row.append(dl,sh);box.appendChild(row);
  if(tags){const p=document.createElement("p");p.textContent=tags;box.appendChild(p);}}
function styleAllowed(id){const st=STYLES.find(s=>s.id===id);
  if(st&&!st.free&&!isPro()){alert(t("stylePro"));return false;}return true;}

let videoURL=null;
$("videoFile").onchange=e=>{const f=e.target.files[0];if(!f)return;
  videoURL=URL.createObjectURL(f);const v=$("videoPreview");
  v.src=videoURL;v.classList.remove("hidden");
  v.onloadedmetadata=()=>{$("cutEnd").value=Math.min(30,Math.floor(v.duration)||30);};};
$("renderCut").onclick=async()=>{
  const v=$("videoPreview");if(!videoURL)return alert(t("needVideo"));
  if(!styleAllowed($("cutStyle").value))return;
  const start=parseFloat($("cutStart").value)||0,end=parseFloat($("cutEnd").value)||0;
  if(end<=start)return alert(t("badRange"));
  const canvas=$("stage"),ctx=canvas.getContext("2d");
  const{rec,done}=recorderFor(canvas,v);const prog=$("cutProgress");
  prog.classList.remove("hidden");prog.value=0;
  v.currentTime=start;await new Promise(r=>v.onseeked=r);
  rec.start(250);await v.play();
  const draw=()=>{const c=cropCover(v.videoWidth||720,v.videoHeight||1280,720,1280);
    ctx.drawImage(v,c.x,c.y,c.w,c.h,0,0,720,1280);
    drawCaption(ctx,$("cutCaption").value,$("cutStyle").value,$("cutCaptionPos").value);drawOverlay(ctx,$("cutOverlay").value,$("cutOverlayPos").value);
    prog.value=Math.min(100,(v.currentTime-start)/(end-start)*100);
    if(v.currentTime<end&&!v.ended)requestAnimationFrame(draw);
    else{v.pause();rec.stop();}};
  draw();const blob=await done;prog.classList.add("hidden");
  showResult("cutResult",blob,$("cutTags").value.trim());};

let images=[];
$("imageFiles").onchange=e=>{images=[...e.target.files];const th=$("thumbs");th.innerHTML="";
  images.forEach(f=>{const img=document.createElement("img");img.src=URL.createObjectURL(f);th.appendChild(img);});};
$("renderStory").onclick=async()=>{
  const lines=$("storyText").value.split("\n").map(s=>s.trim()).filter(Boolean);
  if(!images.length||!lines.length)return alert(t("needImages"));
  if(!styleAllowed($("storyStyle").value))return;
  const sec=Math.max(2,Math.min(10,parseFloat($("secPerImage").value)||4));
  const imgs=await Promise.all(images.map(f=>new Promise((res,rej)=>{
    const img=new Image();img.onload=()=>res(img);img.onerror=rej;img.src=URL.createObjectURL(f);})));
  const canvas=$("stage"),ctx=canvas.getContext("2d");
  const{rec,done}=recorderFor(canvas,null);const prog=$("storyProgress");
  prog.classList.remove("hidden");rec.start(250);
  const total=imgs.length*sec*1000,t0=performance.now();
  await new Promise(resolve=>{const draw=now=>{
      const el=now-t0;if(el>=total)return resolve();
      const idx=Math.min(imgs.length-1,Math.floor(el/(sec*1000)));
      const img=imgs[idx],zoom=1+0.08*((el%(sec*1000))/(sec*1000));
      const c=cropCover(img.naturalWidth,img.naturalHeight,720,1280);
      const w=c.w/zoom,h=c.h/zoom;
      ctx.drawImage(img,c.x+(c.w-w)/2,c.y+(c.h-h)/2,w,h,0,0,720,1280);
      drawCaption(ctx,lines[idx%lines.length],$("storyStyle").value,$("storyCaptionPos").value);drawOverlay(ctx,$("storyOverlay").value,$("storyOverlayPos").value);
      prog.value=el/total*100;requestAnimationFrame(draw);};
    requestAnimationFrame(draw);});
  rec.stop();const blob=await done;prog.classList.add("hidden");
  showResult("storyResult",blob,"#lefind lefindapp.com");};

fillSelects();applyLang();refreshPreviews();
}
