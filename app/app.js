"use strict";
const APP_VERSION = "1.0.8";
const PUBLIC_KEY_B64 = "A40zgH36jDxUFIWoetNfMsoe3JKRznJwtTxvKiNnVTg="; // chave PÚBLICA Ed25519, mesma do PC
const CAPTION_LANGS = [["pt","Português"],["en","English"],["es","Español"],["fr","Français"],["de","Deutsch"],
  ["hi","हिन्दी"],["it","Italiano"],["zh","中文"],["ja","日本語"],["ar","العربية"]];
const STYLES = [
  {id:"tiktok_amarelo",nome:"TikTok Amarelo",free:true,fg:"#ffe600",bg:"rgba(0,0,0,.55)"},
  {id:"destaque_verde",nome:"Destaque Verde",free:true,fg:"#39ff6a",bg:"rgba(0,0,0,.55)"},
  {id:"palavra_por_palavra",nome:"Palavra por Palavra ⭐PRO",free:false,fg:"#ffffff",bg:"rgba(0,0,0,.65)"},
  {id:"branco_limpo",nome:"Branco Limpo ⭐PRO",free:false,fg:"#ffffff",bg:"rgba(0,0,0,.45)"}];
const I18N = {
pt:{tagline:"Corta e cria no celular, sem mensalidade",cortesDesc:"Corta vídeo e escolhe legenda, idioma e tags",conteudoDesc:"Imagens viram vídeo com legenda",proDesc:"Sem logo, todos os estilos. Mesma chave do PC",pcFunnel:"Quer tudo sem limite? Baixe o LE.FIND completo no PC: lefindapp.com",pickVideo:"📹 Escolher vídeo",start:"Começo (s)",end:"Fim (s)",caption:"Legenda do corte (opcional)",style:"Estilo de legenda",language:"Idioma",tags:"Tags",makeClip:"✂️ Fazer o corte",pickImages:"🖼️ Escolher imagens",story:"Sua história (uma frase por linha)",seconds:"Segundos por imagem",makeVideo:"🎬 Transformar em vídeo",keyLabel:"Chave PRO (a mesma do PC)",activate:"Ativar PRO",getPro:"Quero o PRO no PC",install:"📲 Instalar o LE.FIND no celular",update:"Tem versão nova do app:",welcomeTitle:"Ei! Eu sou a Lele 🐝",welcomeText:"Em poucos minutos você sai daqui com seu primeiro vídeo pronto. Sem cadastro. O celular é rápido e leve — a máquina completa é no PC.",startBtn:"Começar",skipBtn:"Já conheço",share:"Compartilhar",download:"Baixar vídeo",proOn:"⭐ PRO ativo até ",proOff:"Plano grátis: logo nos vídeos e 2 estilos de legenda.",needVideo:"Escolha um vídeo primeiro.",needImages:"Escolha pelo menos 1 imagem e escreva a história.",badRange:"Confira começo e fim do corte.",stylePro:"Esse estilo é do PRO. Ative a chave ou use um estilo grátis.",keyBad:"Chave não confere. Copie a chave inteira do PC.",keyExpired:"Essa chave expirou em ",keyOk:"⭐ PRO ativado! Sem logo até ",noCrypto:"Este aparelho não confere a chave aqui. Use o PRO no PC por enquanto.",rendering:"Gerando vídeo no seu celular..."},
en:{tagline:"Cut and create on your phone, no monthly fee",cortesDesc:"Cut video, pick captions, language and tags",conteudoDesc:"Images become captioned video",proDesc:"No logo, all styles. Same key as PC",pcFunnel:"Want it all, unlimited? Get full LE.FIND on PC: lefindapp.com",pickVideo:"📹 Pick a video",start:"Start (s)",end:"End (s)",caption:"Clip caption (optional)",style:"Caption style",language:"Language",tags:"Tags",makeClip:"✂️ Make the clip",pickImages:"🖼️ Pick images",story:"Your story (one sentence per line)",seconds:"Seconds per image",makeVideo:"🎬 Turn into video",keyLabel:"PRO key (same as PC)",activate:"Activate PRO",getPro:"Get PRO on PC",install:"📲 Install LE.FIND on this phone",update:"New app version available:",welcomeTitle:"Hi! I'm Lele 🐝",welcomeText:"In a few minutes you leave with your first finished video. No signup. The phone is fast and light — the full machine is on PC.",startBtn:"Start",skipBtn:"I know it",share:"Share",download:"Download video",proOn:"⭐ PRO active until ",proOff:"Free plan: logo on videos and 2 caption styles.",needVideo:"Pick a video first.",needImages:"Pick at least 1 image and write the story.",badRange:"Check clip start and end.",stylePro:"That style is PRO. Activate your key or use a free style.",keyBad:"Key doesn't check out. Copy the full key from PC.",keyExpired:"That key expired on ",keyOk:"⭐ PRO activated! No logo until ",noCrypto:"This device can't verify the key here. Use PRO on PC for now.",rendering:"Rendering video on your phone..."},
es:{tagline:"Corta y crea en el celular, sin mensualidad",cortesDesc:"Corta video y elige subtítulos, idioma y tags",conteudoDesc:"Imágenes se vuelven video con subtítulos",proDesc:"Sin logo, todos los estilos. Misma clave del PC",pcFunnel:"¿Quieres todo sin límite? Descarga LE.FIND completo en PC: lefindapp.com",pickVideo:"📹 Elegir video",start:"Inicio (s)",end:"Fin (s)",caption:"Subtítulo del corte (opcional)",style:"Estilo de subtítulo",language:"Idioma",tags:"Tags",makeClip:"✂️ Hacer el corte",pickImages:"🖼️ Elegir imágenes",story:"Tu historia (una frase por línea)",seconds:"Segundos por imagen",makeVideo:"🎬 Convertir en video",keyLabel:"Clave PRO (la misma del PC)",activate:"Activar PRO",getPro:"Quiero el PRO en PC",install:"📲 Instalar LE.FIND en el celular",update:"Hay versión nueva de la app:",welcomeTitle:"¡Hola! Soy Lele 🐝",welcomeText:"En pocos minutos sales con tu primer video listo. Sin registro. El celular es rápido y ligero — la máquina completa está en PC.",startBtn:"Empezar",skipBtn:"Ya lo conozco",share:"Compartir",download:"Descargar video",proOn:"⭐ PRO activo hasta ",proOff:"Plan gratis: logo en los videos y 2 estilos.",needVideo:"Elige un video primero.",needImages:"Elige al menos 1 imagen y escribe la historia.",badRange:"Revisa inicio y fin del corte.",stylePro:"Ese estilo es PRO. Activa la clave o usa un estilo gratis.",keyBad:"La clave no coincide. Copia la clave completa del PC.",keyExpired:"Esa clave venció el ",keyOk:"⭐ ¡PRO activado! Sin logo hasta ",noCrypto:"Este aparato no verifica la clave aquí. Usa el PRO en PC por ahora.",rendering:"Generando video en tu celular..."},
fr:{tagline:"Coupez et créez sur le téléphone, sans abonnement",cortesDesc:"Coupez, choisissez sous-titres, langue et tags",conteudoDesc:"Les images deviennent vidéo sous-titrée",proDesc:"Sans logo, tous les styles. Même clé que PC",pcFunnel:"Tout, sans limite ? LE.FIND complet sur PC : lefindapp.com",pickVideo:"📹 Choisir une vidéo",start:"Début (s)",end:"Fin (s)",caption:"Sous-titre du clip (optionnel)",style:"Style de sous-titre",language:"Langue",tags:"Tags",makeClip:"✂️ Faire le clip",pickImages:"🖼️ Choisir des images",story:"Votre histoire (une phrase par ligne)",seconds:"Secondes par image",makeVideo:"🎬 Transformer en vidéo",keyLabel:"Clé PRO (même que PC)",activate:"Activer PRO",getPro:"Je veux le PRO sur PC",install:"📲 Installer LE.FIND",update:"Nouvelle version :",welcomeTitle:"Salut ! Je suis Lele 🐝",welcomeText:"En quelques minutes, votre première vidéo est prête. Sans inscription. Le téléphone est léger — la machine complète est sur PC.",startBtn:"Commencer",skipBtn:"Je connais",share:"Partager",download:"Télécharger",proOn:"⭐ PRO actif jusqu'au ",proOff:"Gratuit : logo sur les vidéos et 2 styles.",needVideo:"Choisissez d'abord une vidéo.",needImages:"Choisissez au moins 1 image et écrivez l'histoire.",badRange:"Vérifiez début et fin.",stylePro:"Style PRO. Activez la clé ou utilisez un style gratuit.",keyBad:"Clé invalide. Copiez la clé complète du PC.",keyExpired:"Clé expirée le ",keyOk:"⭐ PRO activé ! Sans logo jusqu'au ",noCrypto:"Cet appareil ne vérifie pas la clé ici. Utilisez le PRO sur PC.",rendering:"Génération sur votre téléphone..."},
de:{tagline:"Schneiden und erstellen am Handy, ohne Abo",cortesDesc:"Video schneiden, Untertitel, Sprache und Tags wählen",conteudoDesc:"Bilder werden Video mit Untertiteln",proDesc:"Ohne Logo, alle Stile. Gleicher Schlüssel wie PC",pcFunnel:"Alles unbegrenzt? LE.FIND komplett am PC: lefindapp.com",pickVideo:"📹 Video wählen",start:"Start (s)",end:"Ende (s)",caption:"Untertitel des Clips (optional)",style:"Untertitel-Stil",language:"Sprache",tags:"Tags",makeClip:"✂️ Clip machen",pickImages:"🖼️ Bilder wählen",story:"Deine Geschichte (ein Satz pro Zeile)",seconds:"Sekunden pro Bild",makeVideo:"🎬 Video erstellen",keyLabel:"PRO-Schlüssel (wie am PC)",activate:"PRO aktivieren",getPro:"PRO am PC holen",install:"📲 LE.FIND installieren",update:"Neue App-Version:",welcomeTitle:"Hallo! Ich bin Lele 🐝",welcomeText:"In wenigen Minuten ist dein erstes Video fertig. Ohne Anmeldung. Das Handy ist leicht — die volle Maschine ist am PC.",startBtn:"Starten",skipBtn:"Kenne ich",share:"Teilen",download:"Video laden",proOn:"⭐ PRO aktiv bis ",proOff:"Gratis: Logo in Videos und 2 Stile.",needVideo:"Wähle zuerst ein Video.",needImages:"Mindestens 1 Bild wählen und Geschichte schreiben.",badRange:"Start und Ende prüfen.",stylePro:"Dieser Stil ist PRO. Schlüssel aktivieren oder Gratis-Stil nutzen.",keyBad:"Schlüssel stimmt nicht. Ganzen Schlüssel vom PC kopieren.",keyExpired:"Schlüssel abgelaufen am ",keyOk:"⭐ PRO aktiviert! Ohne Logo bis ",noCrypto:"Dieses Gerät prüft den Schlüssel hier nicht. PRO am PC nutzen.",rendering:"Video wird am Handy erstellt..."}};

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

// v1.0.5: legenda automática, narração, exemplo pronto
Object.assign(I18N.pt,{exampleTitle:"▶️ Testar com exemplo pronto",exampleDesc:"Sem ter vídeo nem imagens: a Lele monta um exemplo pra você testar agora",exampleCut:"🐝 Usar vídeo de exemplo",exampleStoryBtn:"🐝 Usar imagens e história de exemplo",listen:"🎙️ Ouvir e legendar",listenStop:"⏹️ Parar de ouvir",listenHint:"Toque e o vídeo toca: o aparelho ouve pelo microfone e escreve a legenda sozinho. Permita o microfone e deixe o som alto. Se não funcionar neste aparelho, digite a legenda.",listenUnsupported:"Este navegador não ouve para legendar. Digite a legenda ou use o Chrome no Android.",listenError:"Não consegui ouvir. Confira a permissão do microfone, aumente o som e tente de novo — ou digite a legenda.",hearNarration:"🔊 Ouvir narração da história",narrationNote:"A voz do aparelho narra a história no idioma escolhido, durante a prévia e enquanto o vídeo é gerado. Nesta versão a voz toca no aparelho e ainda não fica gravada dentro do arquivo.",exampleCaptionText:"Olha como é fácil criar cortes com a Lele!",exampleStory:"A Lele acordou cedo para trabalhar.\nEla cortou o vídeo e colocou a legenda.\nAgora é a sua vez de criar e postar!",exampleOverlay:"Segue meu canal",makingExample:"Montando exemplo..."});
Object.assign(I18N.en,{exampleTitle:"▶️ Try the ready example",exampleDesc:"No video or images needed: Lele builds an example to test now",exampleCut:"🐝 Use example video",exampleStoryBtn:"🐝 Use example images and story",listen:"🎙️ Listen and caption",listenStop:"⏹️ Stop listening",listenHint:"Tap and the video plays: your phone listens through the microphone and writes the caption. Allow the microphone and turn the volume up. If it doesn't work on this device, type the caption.",listenUnsupported:"This browser can't listen to caption. Type the caption or use Chrome on Android.",listenError:"Couldn't listen. Check microphone permission, turn volume up and retry — or type the caption.",hearNarration:"🔊 Hear story narration",narrationNote:"Your device voice narrates the story in the chosen language during preview and while rendering. In this version the voice plays on the device and is not yet recorded inside the file.",exampleCaptionText:"See how easy it is to make clips with Lele!",exampleStory:"Lele woke up early to work.\nShe cut the video and added captions.\nNow it's your turn to create and post!",exampleOverlay:"Follow my channel",makingExample:"Building example..."});
Object.assign(I18N.es,{exampleTitle:"▶️ Probar con ejemplo listo",exampleDesc:"Sin video ni imágenes: Lele arma un ejemplo para probar ahora",exampleCut:"🐝 Usar video de ejemplo",exampleStoryBtn:"🐝 Usar imágenes e historia de ejemplo",listen:"🎙️ Escuchar y subtitular",listenStop:"⏹️ Dejar de escuchar",listenHint:"Toca y el video suena: el aparato escucha por el micrófono y escribe el subtítulo. Permite el micrófono y sube el volumen. Si no funciona, escribe el subtítulo.",listenUnsupported:"Este navegador no escucha para subtitular. Escribe el subtítulo o usa Chrome en Android.",listenError:"No pude escuchar. Revisa el micrófono, sube el volumen e intenta de nuevo, o escribe el subtítulo.",hearNarration:"🔊 Escuchar narración",narrationNote:"La voz del aparato narra en el idioma elegido durante la vista previa y la generación. En esta versión la voz suena en el aparato y aún no queda grabada en el archivo.",exampleCaptionText:"¡Mira qué fácil es crear cortes con Lele!",exampleStory:"Lele se despertó temprano para trabajar.\nCortó el video y puso los subtítulos.\n¡Ahora te toca crear y publicar!",exampleOverlay:"Sigue mi canal",makingExample:"Armando ejemplo..."});
Object.assign(I18N.fr,{exampleTitle:"▶️ Essayer l'exemple prêt",exampleDesc:"Sans vidéo ni images : Lele prépare un exemple à tester",exampleCut:"🐝 Utiliser la vidéo d'exemple",exampleStoryBtn:"🐝 Utiliser images et histoire d'exemple",listen:"🎙️ Écouter et sous-titrer",listenStop:"⏹️ Arrêter d'écouter",listenHint:"Touchez : la vidéo joue et l'appareil écoute via le micro pour écrire le sous-titre. Autorisez le micro et montez le volume. Sinon, tapez le sous-titre.",listenUnsupported:"Ce navigateur n'écoute pas pour sous-titrer. Tapez le sous-titre ou utilisez Chrome sur Android.",listenError:"Écoute impossible. Vérifiez le micro, montez le volume et réessayez, ou tapez le sous-titre.",hearNarration:"🔊 Écouter la narration",narrationNote:"La voix de l'appareil raconte dans la langue choisie pendant l'aperçu et la génération. Dans cette version, la voix joue sur l'appareil et n'est pas encore enregistrée dans le fichier.",exampleCaptionText:"Regarde comme c'est facile de créer avec Lele !",exampleStory:"Lele s'est levée tôt pour travailler.\nElle a coupé la vidéo et ajouté les sous-titres.\nÀ toi de créer et de publier !",exampleOverlay:"Suis ma chaîne",makingExample:"Préparation de l'exemple..."});
Object.assign(I18N.de,{exampleTitle:"▶️ Fertiges Beispiel testen",exampleDesc:"Ohne Video oder Bilder: Lele baut ein Beispiel zum Testen",exampleCut:"🐝 Beispielvideo nutzen",exampleStoryBtn:"🐝 Beispielbilder und Geschichte nutzen",listen:"🎙️ Hören und untertiteln",listenStop:"⏹️ Hören stoppen",listenHint:"Tippen: Das Video läuft und das Gerät hört über das Mikrofon und schreibt den Untertitel. Mikrofon erlauben und laut stellen. Sonst Untertitel tippen.",listenUnsupported:"Dieser Browser hört nicht für Untertitel. Untertitel tippen oder Chrome auf Android nutzen.",listenError:"Hören fehlgeschlagen. Mikrofon prüfen, lauter stellen, erneut versuchen — oder tippen.",hearNarration:"🔊 Erzählung anhören",narrationNote:"Die Gerätestimme erzählt in der gewählten Sprache in Vorschau und Erstellung. In dieser Version spielt die Stimme auf dem Gerät und ist noch nicht in der Datei aufgenommen.",exampleCaptionText:"So leicht machst du Clips mit Lele!",exampleStory:"Lele stand früh auf, um zu arbeiten.\nSie schnitt das Video und fügte Untertitel hinzu.\nJetzt bist du dran: erstellen und posten!",exampleOverlay:"Folge meinem Kanal",makingExample:"Beispiel wird gebaut..."});
const BCP47={pt:"pt-BR",en:"en-US",es:"es-ES",fr:"fr-FR",de:"de-DE",hi:"hi-IN",it:"it-IT",zh:"zh-CN",ja:"ja-JP",ar:"ar-SA"};

Object.assign(I18N.pt,{updateTap:"🔔 Tem versão nova — toque pra atualizar"});
Object.assign(I18N.en,{updateTap:"🔔 New version available — tap to update"});
Object.assign(I18N.es,{updateTap:"🔔 Hay versión nueva — toca para actualizar"});
Object.assign(I18N.fr,{updateTap:"🔔 Nouvelle version — touchez pour mettre à jour"});
Object.assign(I18N.de,{updateTap:"🔔 Neue Version — tippen zum Aktualisieren"});
// v1.0.6: arrastar texto e legenda na prévia
Object.assign(I18N.pt,{dragHint:"👆 Arraste a legenda e o texto com o dedo pra onde quiser: esquerda, direita, cima ou baixo."});
Object.assign(I18N.en,{dragHint:"👆 Drag the caption and the text with your finger anywhere: left, right, up or down."});
Object.assign(I18N.es,{dragHint:"👆 Arrastra el subtítulo y el texto con el dedo a donde quieras: izquierda, derecha, arriba o abajo."});
Object.assign(I18N.fr,{dragHint:"👆 Faites glisser le sous-titre et le texte du doigt où vous voulez : gauche, droite, haut ou bas."});
Object.assign(I18N.de,{dragHint:"👆 Untertitel und Text mit dem Finger ziehen: links, rechts, oben oder unten."});

// v1.0.7: tamanho da fonte legenda/texto
Object.assign(I18N.pt,{captionSize:"Tamanho da legenda",overlaySize:"Tamanho do texto"});
Object.assign(I18N.en,{captionSize:"Caption size",overlaySize:"Text size"});
Object.assign(I18N.es,{captionSize:"Tamaño del subtítulo",overlaySize:"Tamaño del texto"});
Object.assign(I18N.fr,{captionSize:"Taille du sous-titre",overlaySize:"Taille du texte"});
Object.assign(I18N.de,{captionSize:"Untertitel-Größe",overlaySize:"Text-Größe"});

// v1.0.8: botão Sugestões (mesma rota /sugestao do programa PC)
Object.assign(I18N.pt,{sugTitle:"💬 Sugestões",sugDesc:"Conta pra Lele o que achou e o que você precisa",sugAchou:"O que você achou?",sugPrecisa:"O que você precisa que o LE.FIND faça e hoje não faz?",sugEmail:"Seu e-mail (opcional)",sugSend:"Enviar sugestão",sugSending:"Enviando...",sugThanks:"Obrigado! Sua sugestão chegou. 🐝",sugEmpty:"Escreve alguma coisa pra Lele antes de enviar. 🐝",sugError:"Não consegui enviar agora. Confira a internet e tente de novo."});
Object.assign(I18N.en,{sugTitle:"💬 Suggestions",sugDesc:"Tell Lele what you thought and what you need",sugAchou:"What did you think?",sugPrecisa:"What do you need LE.FIND to do that it doesn't do today?",sugEmail:"Your email (optional)",sugSend:"Send suggestion",sugSending:"Sending...",sugThanks:"Thank you! Your suggestion arrived. 🐝",sugEmpty:"Write something for Lele before sending. 🐝",sugError:"Couldn't send now. Check your connection and try again."});
Object.assign(I18N.es,{sugTitle:"💬 Sugerencias",sugDesc:"Cuéntale a Lele qué te pareció y qué necesitas",sugAchou:"¿Qué te pareció?",sugPrecisa:"¿Qué necesitas que LE.FIND haga y hoy no hace?",sugEmail:"Tu correo (opcional)",sugSend:"Enviar sugerencia",sugSending:"Enviando...",sugThanks:"¡Gracias! Tu sugerencia llegó. 🐝",sugEmpty:"Escribe algo para Lele antes de enviar. 🐝",sugError:"No pude enviar ahora. Revisa la conexión e intenta de nuevo."});
Object.assign(I18N.fr,{sugTitle:"💬 Suggestions",sugDesc:"Dis à Lele ce que tu en penses et ce qu'il te faut",sugAchou:"Qu'en as-tu pensé ?",sugPrecisa:"De quoi as-tu besoin que LE.FIND fasse et ne fait pas encore ?",sugEmail:"Ton e-mail (optionnel)",sugSend:"Envoyer la suggestion",sugSending:"Envoi...",sugThanks:"Merci ! Ta suggestion est arrivée. 🐝",sugEmpty:"Écris quelque chose pour Lele avant d'envoyer. 🐝",sugError:"Envoi impossible pour le moment. Vérifie la connexion et réessaie."});
Object.assign(I18N.de,{sugTitle:"💬 Vorschläge",sugDesc:"Sag Lele, wie du es findest und was du brauchst",sugAchou:"Wie findest du es?",sugPrecisa:"Was soll LE.FIND können, was es heute noch nicht kann?",sugEmail:"Deine E-Mail (optional)",sugSend:"Vorschlag senden",sugSending:"Senden...",sugThanks:"Danke! Dein Vorschlag ist angekommen. 🐝",sugEmpty:"Schreib Lele etwas, bevor du sendest. 🐝",sugError:"Senden gerade nicht möglich. Verbindung prüfen und erneut versuchen."});
const URL_SUGESTAO="https://lefind-entrega-chave.parcerias-lefind.workers.dev/sugestao";
function montarMensagemSugestao(achou,precisa,idioma){
  return ["[Feedback do app LE.FIND]","Idioma da tela: "+(idioma||"pt"),
    "App: Android/PWA "+APP_VERSION,"","O que achou:",
    String(achou||"").trim()||"(não escreveu)","","O que precisa que faça e hoje não faz:",
    String(precisa||"").trim()||"(não escreveu)"].join("\n").slice(0,2000);}
function payloadSugestao(achou,precisa,email,idioma){
  return{nome:"Feedback do app",email:String(email||"").trim(),
    mensagem:montarMensagemSugestao(achou,precisa,idioma),idioma:idioma||"pt"};}
function clampFontScale(v){const n=parseFloat(v);return isFinite(n)?clamp01(n,.6,1.6):1;}
function previewFontPx(base,scale,text,softLimit){
  const len=String(text||"").trim().length;
  const fit=len<=softLimit?1:Math.max(.5,Math.sqrt(softLimit/Math.max(len,1)));
  return Math.round(base*clampFontScale(scale)*fit*10)/10;}
function fitCanvasFont(ctx,text,maxW,baseSize,scale,maxLines,minSize){
  let size=Math.max(minSize,Math.round(baseSize*clampFontScale(scale)));
  while(size>minSize){
    ctx.font=`900 ${size}px system-ui,Arial`;
    const lines=wrapText(ctx,text,maxW,99);
    if(lines.length<=maxLines&&lines.every(l=>ctx.measureText(l).width<=maxW))break;
    size-=4;}
  ctx.font=`900 ${size}px system-ui,Arial`;
  return{size,lines:wrapText(ctx,text,maxW,maxLines)};}
const POS_PRESETS={top:{x:.5,y:.12},middle:{x:.5,y:.5},bottom:{x:.5,y:.88}};
function clamp01(v,lo,hi){return Math.min(hi,Math.max(lo,v));}
function normPos(pos,fallback){if(pos&&typeof pos==="object"&&isFinite(pos.x)&&isFinite(pos.y))
  return{x:clamp01(+pos.x,.05,.95),y:clamp01(+pos.y,.04,.96)};
  return{...(POS_PRESETS[pos]||POS_PRESETS[fallback]||POS_PRESETS.bottom)};}
function isNewerVersion(remote,current){
  const a=String(remote||"").split(".").map(n=>parseInt(n,10)||0);
  const b=String(current||"").split(".").map(n=>parseInt(n,10)||0);
  for(let i=0;i<Math.max(a.length,b.length);i++){
    if((a[i]||0)>(b[i]||0))return true;
    if((a[i]||0)<(b[i]||0))return false;}
  return false;}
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
function wrapText(ctx,text,maxW,maxLines=4){const words=String(text||"").split(/\s+/).filter(Boolean);const lines=[];let line="";
  for(const w of words){const t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;}
  if(line)lines.push(line);return lines.slice(0,maxLines);}
function isPro(){try{const e=localStorage.getItem("lefind-pro-expira");
  return !!e&&Date.now()<new Date(e).getTime();}catch(_){return false;}}
if(typeof module!=="undefined")module.exports={I18N,STYLES,CAPTION_LANGS,BCP47,isNewerVersion,base32Decode,parseKey,verifyKey,cropCover,wrapText,APP_VERSION,POS_PRESETS,normPos,clampFontScale,previewFontPx,fitCanvasFont,URL_SUGESTAO,montarMensagemSugestao,payloadSugestao};

// ---------- browser app ----------
if(typeof document!=="undefined"){
const $=id=>document.getElementById(id);
let lang=localStorage.getItem("lefind-lang")||(navigator.language||"pt").slice(0,2);
if(!I18N[lang])lang="pt";
const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.pt[k]||"";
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
function show(id){for(const s of["screenHome","screenCortes","screenConteudo","screenPro","screenSugestoes"])
  $(s).classList.toggle("hidden",s!==id);window.scrollTo(0,0);}
$("goCortes").onclick=()=>show("screenCortes");$("goConteudo").onclick=()=>show("screenConteudo");
$("goPro").onclick=()=>show("screenPro");
$("goSugestoes").onclick=()=>show("screenSugestoes");
document.querySelectorAll("[data-back]").forEach(b=>b.onclick=()=>show("screenHome"));
$("uiLang").onchange=e=>{lang=e.target.value;applyLang();fillSelects();};
if(!localStorage.getItem("lefind-onboarding"))$("onboarding").classList.remove("hidden");
const closeOb=()=>{localStorage.setItem("lefind-onboarding","1");$("onboarding").classList.add("hidden");};
$("obStart").onclick=closeOb;$("obSkip").onclick=closeOb;
let deferredInstall=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("installBtn").classList.remove("hidden");});
$("installBtn").onclick=async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;
  $("installBtn").classList.add("hidden");}};
let swRegistration=null,updateReloading=false;
function showUpdateBanner(){$("updateBanner").classList.remove("hidden");}
(typeof fetch==="function"?fetch("version.json",{cache:"no-store"}).then(r=>r.json()).then(v=>{
  if(isNewerVersion(v.version,APP_VERSION))showUpdateBanner();}).catch(()=>{}):Promise.resolve());
if("serviceWorker"in navigator){
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    if(updateReloading){updateReloading=false;location.reload();}});
  navigator.serviceWorker.register("sw.js").then(reg=>{
    swRegistration=reg;reg.update().catch(()=>{});
    if(reg.waiting&&navigator.serviceWorker.controller)showUpdateBanner();
    reg.addEventListener("updatefound",()=>{
      const nw=reg.installing;if(!nw)return;
      nw.addEventListener("statechange",()=>{
        if(nw.state==="installed"&&navigator.serviceWorker.controller)showUpdateBanner();});});
  }).catch(()=>{});}
$("updateBanner").onclick=async()=>{
  updateReloading=true;
  try{
    if(swRegistration){
      await swRegistration.update();
      const waiting=swRegistration.waiting||swRegistration.installing;
      if(waiting)waiting.postMessage("SKIP_WAITING");
    }
    if("caches"in window){const ks=await caches.keys();
      await Promise.all(ks.map(k=>caches.delete(k)));}
  }catch(_){}
  setTimeout(()=>location.reload(),350);};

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
function drawCaption(ctx,text,styleId,pos,sizeScale=1){
  const st=STYLES.find(s=>s.id===styleId)||STYLES[0];
  const p=normPos(pos,"bottom");
  ctx.textAlign="center";
  const fit=fitCanvasFont(ctx,text,640,54,sizeScale,4,26);
  const lines=fit.lines,lineH=Math.round(fit.size*1.22),boxH=lineH+10;
  const y0=p.y*1280-(lines.length*lineH)/2+fit.size;
  lines.forEach((line,i)=>{const w=Math.min(704,ctx.measureText(line).width+36);
    const cx=clamp01(p.x*720,w/2+8,720-w/2-8);
    ctx.fillStyle=st.bg;ctx.fillRect(cx-w/2,y0+i*lineH-fit.size-6,w,boxH);
    ctx.fillStyle=st.fg;ctx.fillText(line,cx,y0+i*lineH);});
  if(!isPro()){ctx.globalAlpha=.92;ctx.drawImage(beeImg,24,24,92,92);ctx.globalAlpha=1;
    ctx.font="bold 30px system-ui,Arial";ctx.textAlign="left";ctx.fillStyle="#ffd23f";
    ctx.fillText("lefindapp.com",126,84);}}
function drawOverlay(ctx,text,pos,sizeScale=1){
  const txt=String(text||"").trim();if(!txt)return;
  const p=normPos(pos,"top");
  ctx.textAlign="center";
  const fit=fitCanvasFont(ctx,txt,600,46,sizeScale,2,22);
  const lines=fit.lines,lineH=Math.round(fit.size*1.35),boxH=lineH+8;
  const baseY=p.y*1280-(lines.length*lineH)/2;
  lines.forEach((line,i)=>{const w=Math.min(704,ctx.measureText(line).width+44);
    const cx=clamp01(p.x*720,w/2+8,720-w/2-8);
    ctx.fillStyle="rgba(0,0,0,.65)";
    if(ctx.roundRect){ctx.beginPath();ctx.roundRect(cx-w/2,baseY+i*lineH,w,boxH,Math.min(29,boxH/2));ctx.fill();}
    else ctx.fillRect(cx-w/2,baseY+i*lineH,w,boxH);
    ctx.fillStyle="#ffffff";ctx.fillText(line,cx,baseY+fit.size+4+i*lineH);});}
const freePos={cutCaption:{x:.5,y:.88},cutOverlay:{x:.5,y:.12},
  storyCaption:{x:.5,y:.88},storyOverlay:{x:.5,y:.12}};
function placePv(el,p){el.style.left=(p.x*100)+"%";el.style.top=(p.y*100)+"%";
  el.style.bottom="auto";el.style.transform="translate(-50%,-50%)";}
function makeDraggable(el,box,pos){
  el.classList.add("draggable");
  el.addEventListener("pointerdown",e=>{
    e.preventDefault();
    const r=box.getBoundingClientRect();
    const move=ev=>{pos.x=clamp01((ev.clientX-r.left)/r.width,.05,.95);
      pos.y=clamp01((ev.clientY-r.top)/r.height,.04,.96);placePv(el,pos);};
    move(e);
    const up=()=>{removeEventListener("pointermove",move);removeEventListener("pointerup",up);
      removeEventListener("pointercancel",up);};
    addEventListener("pointermove",move);addEventListener("pointerup",up);
    addEventListener("pointercancel",up);});}
function renderPreview(boxId,styleId,captionText,overlayText,captionPos,overlayPos,captionScale=1,overlayScale=1){
  const box=$(boxId);if(!box)return;
  const st=STYLES.find(x=>x.id===styleId)||STYLES[0];
  const text=String(captionText||"").trim()||t("exampleCaption");
  box.innerHTML="";
  const ov=String(overlayText||"").trim();
  const d=document.createElement("div");
  d.className="pvOverlay"+(ov?"":" ghost");d.textContent=ov||t("exampleOverlay");
  d.style.fontSize=previewFontPx(19,overlayScale,d.textContent,22)+"px";
  placePv(d,overlayPos);makeDraggable(d,box,overlayPos);box.appendChild(d);
  if(!st.free&&!isPro()){const l=document.createElement("div");l.className="pvLock";l.textContent="🔒 PRO";box.appendChild(l);}
  const cap=document.createElement("div");cap.className="pvCaption";
  cap.style.color=st.fg;cap.style.background=st.bg;
  cap.style.fontSize=previewFontPx(27,captionScale,text,28)+"px";
  placePv(cap,captionPos);makeDraggable(cap,box,captionPos);
  if(st.id==="palavra_por_palavra"){
    text.split(/\s+/).slice(0,6).forEach((w,i)=>{
      const sp=document.createElement("span");sp.textContent=w;
      if(i===1)sp.className="hl";else if(i>1)sp.style.opacity=".55";
      cap.appendChild(sp);cap.appendChild(document.createTextNode(" "));});
  }else cap.textContent=text;
  box.appendChild(cap);}
function fontScaleOf(id){const el=$(id);return clampFontScale(el?parseFloat(el.value)/100:1);}
function refreshSizeLabels(){for(const id of["cutCaptionSize","cutOverlaySize","storyCaptionSize","storyOverlaySize"]){
  const el=$(id),lab=$(id+"Val");if(el&&lab)lab.textContent=el.value+"%";}}
function refreshPreviews(){refreshSizeLabels();
  renderPreview("cutPreview",$("cutStyle").value,$("cutCaption").value,$("cutOverlay").value,freePos.cutCaption,freePos.cutOverlay,fontScaleOf("cutCaptionSize"),fontScaleOf("cutOverlaySize"));
  const firstLine=($("storyText").value.split("\n").find(x=>x.trim())||"");
  renderPreview("storyPreview",$("storyStyle").value,firstLine,$("storyOverlay").value,freePos.storyCaption,freePos.storyOverlay,fontScaleOf("storyCaptionSize"),fontScaleOf("storyOverlaySize"));}
for(const[id,key]of[["cutCaptionPos","cutCaption"],["cutOverlayPos","cutOverlay"],
  ["storyCaptionPos","storyCaption"],["storyOverlayPos","storyOverlay"]]){
  $(id).addEventListener("change",()=>{Object.assign(freePos[key],POS_PRESETS[$(id).value]||POS_PRESETS.bottom);
    refreshPreviews();});}
for(const id of["cutStyle","cutCaption","cutOverlay","storyStyle","storyText","storyOverlay","cutCaptionSize","cutOverlaySize","storyCaptionSize","storyOverlaySize"]){
  $(id).addEventListener("input",refreshPreviews);$(id).addEventListener("change",refreshPreviews);}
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
  const dl=document.createElement("button");dl.className="dlSmall";dl.textContent="⬇️ "+t("download");
  dl.onclick=()=>{const a=document.createElement("a");a.href=url;a.download="lefind."+ext;a.click();};
  const sh=document.createElement("button");sh.className="shareBig";sh.textContent="📤 "+t("share");
  sh.onclick=async()=>{const file=new File([blob],"lefind."+ext,{type:blob.type});
    const data={files:[file],text:(tags||"")+" lefindapp.com"};
    if(navigator.canShare&&navigator.canShare(data))await navigator.share(data).catch(()=>{});
    else dl.click();};
  box.append(sh,dl);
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
    drawCaption(ctx,$("cutCaption").value,$("cutStyle").value,freePos.cutCaption,fontScaleOf("cutCaptionSize"));drawOverlay(ctx,$("cutOverlay").value,freePos.cutOverlay,fontScaleOf("cutOverlaySize"));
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
  prog.classList.remove("hidden");rec.start(250);speakStory();
  const total=imgs.length*sec*1000,t0=performance.now();
  await new Promise(resolve=>{const draw=now=>{
      const el=now-t0;if(el>=total)return resolve();
      const idx=Math.min(imgs.length-1,Math.floor(el/(sec*1000)));
      const img=imgs[idx],zoom=1+0.08*((el%(sec*1000))/(sec*1000));
      const c=cropCover(img.naturalWidth,img.naturalHeight,720,1280);
      const w=c.w/zoom,h=c.h/zoom;
      ctx.drawImage(img,c.x+(c.w-w)/2,c.y+(c.h-h)/2,w,h,0,0,720,1280);
      drawCaption(ctx,lines[idx%lines.length],$("storyStyle").value,freePos.storyCaption,fontScaleOf("storyCaptionSize"));drawOverlay(ctx,$("storyOverlay").value,freePos.storyOverlay,fontScaleOf("storyOverlaySize"));
      prog.value=el/total*100;requestAnimationFrame(draw);};
    requestAnimationFrame(draw);});
  rec.stop();const blob=await done;prog.classList.add("hidden");
  showResult("storyResult",blob,"#lefind lefindapp.com");};


// ---- v1.0.5: ouvir e legendar / narração / exemplo pronto ----
let recognition=null,listening=false;
function stopListening(){listening=false;const b=$("listenBtn");
  b.classList.remove("on");b.textContent=t("listen");
  if(recognition){try{recognition.stop();}catch(_){} recognition=null;}}
$("listenBtn").onclick=()=>{
  if(listening){stopListening();$("videoPreview").pause();return;}
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR)return alert(t("listenUnsupported"));
  if(!videoURL)return alert(t("needVideo"));
  recognition=new SR();recognition.lang=BCP47[$("cutLang").value]||"pt-BR";
  recognition.continuous=true;recognition.interimResults=true;
  const base=$("cutCaption").value.trim();
  recognition.onresult=e=>{let final="",interim="";
    for(const r of e.results){if(r.isFinal)final+=r[0].transcript+" ";else interim+=r[0].transcript;}
    $("cutCaption").value=((base?base+" ":"")+final+interim).trim();refreshPreviews();};
  recognition.onerror=e=>{if(e.error!=="aborted")alert(t("listenError"));stopListening();};
  recognition.onend=()=>{if(listening)stopListening();};
  const v=$("videoPreview");v.currentTime=parseFloat($("cutStart").value)||0;
  listening=true;const b=$("listenBtn");b.classList.add("on");b.textContent=t("listenStop");
  try{recognition.start();}catch(_){stopListening();return alert(t("listenError"));}
  v.play().catch(()=>{});
  const end=parseFloat($("cutEnd").value)||0;
  const tick=setInterval(()=>{if(!listening||v.ended||(end&&v.currentTime>=end)){
    clearInterval(tick);if(listening){stopListening();v.pause();}}},400);};
function speakStory(){
  const lines=$("storyText").value.split("\n").map(x=>x.trim()).filter(Boolean);
  if(!lines.length||!("speechSynthesis"in window))return;
  speechSynthesis.cancel();
  const code=BCP47[$("storyLang").value]||"pt-BR";
  const voice=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith(code.slice(0,2)));
  lines.forEach(line=>{const u=new SpeechSynthesisUtterance(line);
    u.lang=code;if(voice)u.voice=voice;u.rate=0.98;speechSynthesis.speak(u);});}
$("hearBtn").onclick=speakStory;
function exampleCanvas(w,h,hue,title){
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,w,h);
  g.addColorStop(0,`hsl(${hue},70%,28%)`);g.addColorStop(1,"#0a0a12");
  x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle="rgba(255,210,63,.25)";
  for(let i=0;i<26;i++){x.beginPath();x.arc((i*173)%w,(i*311)%h,14+(i%5)*9,0,7);x.fill();}
  if(beeImg.complete&&beeImg.naturalWidth)x.drawImage(beeImg,w/2-170,h/2-300,340,340);
  x.fillStyle="#fff";x.font="900 64px system-ui,Arial";x.textAlign="center";
  wrapText(x,title,w-120).forEach((line,i)=>x.fillText(line,w/2,h/2+150+i*76));
  x.fillStyle="#ffd23f";x.font="900 44px system-ui,Arial";x.fillText("LE.FIND",w/2,h-70);
  return c;}
async function useExampleStory(){
  show("screenConteudo");
  const hues=[265,200,330],files=[];
  for(let i=0;i<3;i++){
    const blob=await new Promise(r=>exampleCanvas(720,1280,hues[i],"LE.FIND 🐝").toBlob(r,"image/png"));
    files.push(new File([blob],"exemplo-"+(i+1)+".png",{type:"image/png"}));}
  images=files;const th=$("thumbs");th.innerHTML="";
  images.forEach(f=>{const img=document.createElement("img");img.src=URL.createObjectURL(f);th.appendChild(img);});
  $("storyText").value=t("exampleStory");$("storyOverlay").value=t("exampleOverlay");
  refreshPreviews();}
async function useExampleCut(){
  show("screenCortes");
  const btn=$("exampleCutBtn");btn.textContent=t("makingExample");btn.disabled=true;
  try{
    const c=exampleCanvas(720,1280,265,t("exampleCaptionText"));
    const{rec,done}=recorderFor(c,null);rec.start(250);
    const x=c.getContext("2d"),t0=performance.now();
    await new Promise(res=>{const draw=now=>{const el=now-t0;if(el>=4000)return res();
      const zoom=1+0.06*(el/4000);
      x.save();x.translate(360,640);x.scale(zoom,zoom);x.translate(-360,-640);
      x.drawImage(exampleCanvas(720,1280,265,t("exampleCaptionText")),0,0);x.restore();
      requestAnimationFrame(draw);};requestAnimationFrame(draw);});
    rec.stop();const blob=await done;
    videoURL=URL.createObjectURL(blob);const v=$("videoPreview");
    v.src=videoURL;v.classList.remove("hidden");
    $("cutStart").value=0;$("cutEnd").value=4;
    $("cutCaption").value=t("exampleCaptionText");$("cutOverlay").value=t("exampleOverlay");
    $("cutTags").value="#cortes #viral #lefind";refreshPreviews();
  }finally{btn.textContent=t("exampleCut");btn.disabled=false;}}
$("exampleStoryBtn").onclick=useExampleStory;
$("exampleCutBtn").onclick=useExampleCut;
$("goExample").onclick=useExampleStory;
$("obExample").onclick=()=>{closeOb();useExampleStory();};

$("sugSend").onclick=async()=>{
  const achou=$("sugAchou").value.trim(),precisa=$("sugPrecisa").value.trim();
  const status=$("sugStatus"),btn=$("sugSend");
  if(!achou&&!precisa){status.textContent=t("sugEmpty");return;}
  btn.disabled=true;status.textContent=t("sugSending");
  try{
    const r=await fetch(URL_SUGESTAO,{method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(payloadSugestao(achou,precisa,$("sugEmail").value,lang))});
    if(!r.ok)throw new Error("http "+r.status);
    status.textContent=t("sugThanks");
    $("sugAchou").value="";$("sugPrecisa").value="";$("sugEmail").value="";
  }catch(_){status.textContent=t("sugError");}
  finally{btn.disabled=false;}};

fillSelects();applyLang();refreshPreviews();
}
