

var currentStoryId = null;
var currentScreen = 'screen-hub';
var activeContact = null;
var currentFilter = 'all';
var currentSearch = '';
var isXDMOpen = false;
var usedPhotoIndex = 1;
var visibleCount = 12;

function getAIImage(promptText, seed) {
  var num = usedPhotoIndex++;
  // Gera retratos estilizados únicos em alta definição que carregam no celular sem bloqueio
  var style = (promptText.indexOf("GL") !== -1) ? "lorelei" : "avataaars";
  var bg = "1e1b4b,311042,4c0519,0f172a";
  if (promptText.indexOf("Idol") !== -1) bg = "6d28d9,db2777,9333ea";
  if (promptText.indexOf("Vampiro") !== -1) bg = "7f1d1d,991b1b,450a0a";
  if (promptText.indexOf("COD") !== -1) bg = "064e3b,0f172a,1e293b";

  var host = ["api", "dicebear", "com"].join(".");
  return "https://" + host + "/9.x/" + style + "/svg?seed=" + encodeURIComponent(promptText + num) + "&backgroundColor=" + bg;
}
var universes = [
  { category: "idol", romanceType: "hetero", badge: "Hétero ❤️ • Idol", themeClass: "theme-idol", specialAppLabel: "StarBubble", specialAppTitle: "StarBubble Oficial 🫧", titles: ["Bastidores da Fama", "Flagra no Estúdio B", "Turnê Mundial Proibida"], partners: [{ name: "Vesper ❤️", role: "Vocalista Principal" }, { name: "Haruto", role: "Dançarino Líder" }], opening: "O Star Shot acabou de soltar nossa foto juntos. Você quer que eu assuma nosso namoro agora?" },
  { category: "idol", romanceType: "hetero", badge: "Hétero ❤️ • Fã de Idol", themeClass: "theme-fan", specialAppLabel: "StarBubble", specialAppTitle: "StarBubble VIP 🫧", titles: ["Notificação do Bias", "Fila 1 do Fansign", "A Carta que Ele Leu"], partners: [{ name: "Vesper 🫧", role: "Seu Bias • Ídolo Global" }, { name: "Kaien", role: "Maknae de Ouro" }], opening: "Não conta pra ninguém que consegui seu contato... desde que li sua carta no fansign não paro de pensar em você." },
  { category: "mafia", romanceType: "hetero", badge: "Hétero ❤️ • Máfia", themeClass: "theme-mafia", specialAppLabel: "BlackLine", specialAppTitle: "BlackLine Criptografado 🔒", titles: ["A Obsessão do Chefão", "Rainha da Cosa Nostra", "Noites em Milão"], partners: [{ name: "Lorenzo Moretti", role: "Don da Família Moretti" }, { name: "Dante Valenti", role: "Subchefe" }], opening: "Pra te ter, eu não recuo de nada. O pior: eu chamo isso de amor. Entre no carro agora." },
  { category: "sobrenatural", romanceType: "hetero", badge: "Hétero ❤️ • Vampiro & Demônio", themeClass: "theme-sobrenatural", specialAppLabel: "Grimório", specialAppTitle: "Grimório Noturno 🩸", titles: ["Entre Sangue e Chamas", "Mordida da Meia-Noite", "Lua de Sangue"], partners: [{ name: "Damian Nocturne 🩸", role: "Vampiro Original" }, { name: "Azazel 🔥", role: "Príncipe Demônio" }], opening: "O cheiro do seu sangue atraiu todo o submundo esta noite. Deixe eu proteger você antes da meia-noite." },
  { category: "cod", romanceType: "hetero", badge: "Hétero ❤️ • COD & Militar", themeClass: "theme-mafia", specialAppLabel: "Rádio", specialAppTitle: "Task Force 141 💀", titles: ["Missão com Ghost 💀", "Sob a Máscara de König", "Resgate na Base"], partners: [{ name: "Simon Ghost Riley 💀", role: "Tenente • Task Force 141" }, { name: "König 🪖", role: "Sniper • KorTac" }], opening: "Abaixa a cabeça e fica perto de mim. Ninguém toca em você enquanto eu estiver aqui." },
  { category: "idol", romanceType: "bl", badge: "BL 💙 • Idol & Fã", themeClass: "theme-fan", specialAppLabel: "StarBubble", specialAppTitle: "StarBubble BL 💙", titles: ["Dois Idols, Um Segredo (BL)", "Dueto Proibido no Palco (BL)", "O Vocalista e o Fã Nº 1 (BL)"], partners: [{ name: "Min-jae 💙", role: "Líder do Grupo" }, { name: "Taehyun 💙", role: "Vocalista" }], opening: "Quando as câmeras desligam, você é o único que eu quero por perto. Não quero mais esconder o que temos." },
  { category: "mafia", romanceType: "bl", badge: "BL 💙 • Máfia", themeClass: "theme-mafia", specialAppLabel: "BlackLine", specialAppTitle: "BlackLine Privado 🔒", titles: ["O Don e seu Guarda-Costas (BL)", "Herdeiros Rivais (BL)"], partners: [{ name: "Alessandro Conti 💙", role: "Chefe da Família" }, { name: "Viktor Volkov 💙", role: "Líder da Bratva" }], opening: "Eu comando a cidade inteira, mas bastou um olhar seu para me deixar sem defesa. Fique comigo esta noite." },
  { category: "sobrenatural", romanceType: "bl", badge: "BL 💙 • Vampiro & Demônio", themeClass: "theme-sobrenatural", specialAppLabel: "Grimório", specialAppTitle: "Grimório Sombrio 🩸", titles: ["O Vampiro e o Caçador (BL)", "Pacto com o Príncipe Demônio (BL)"], partners: [{ name: "Lucien Vlad 🩸", role: "Lorde dos Vampiros" }, { name: "Malakor 🔥", role: "Demônio das Sombras" }], opening: "Eu atravessei séculos na escuridão até encontrar você. Não tente fugir do nosso destino agora." },
  { category: "cod", romanceType: "bl", badge: "BL 💙 • COD & Militar", themeClass: "theme-mafia", specialAppLabel: "Rádio", specialAppTitle: "Canal 141 💀", titles: ["Ghost & Você (BL)", "Parceiros de Trincheira (BL)"], partners: [{ name: "Simon Ghost Riley 💀", role: "Tenente • Task Force 141" }, { name: "Soap MacTavish 💙", role: "Sargento • 141" }], opening: "Eu nunca tiro essa máscara na frente de ninguém... mas com você é diferente." },
  { category: "idol", romanceType: "gl", badge: "GL 💖 • Idol & Fã", themeClass: "theme-romance", specialAppLabel: "StarBubble", specialAppTitle: "StarBubble GL 💖", titles: ["A Vocalista e a Bailarina (GL)", "Minha Bias Me Notou (GL)", "Segredo nos Camarins (GL)"], partners: [{ name: "Sora 💖", role: "Main Dancer" }, { name: "Yuna 💖", role: "Visual & Líder" }], opening: "Todo mundo acha que somos apenas colegas de grupo, mas meu coração dispara toda vez que você segura minha mão." },
  { category: "mafia", romanceType: "gl", badge: "GL 💖 • Máfia", themeClass: "theme-mafia", specialAppLabel: "BlackLine", specialAppTitle: "BlackLine VIP 🔒", titles: ["A Rainha da Máfia e a Espiã (GL)", "A Herdeira de Milão (GL)"], partners: [{ name: "Valentina Moretti 💖", role: "Chefe Suprema" }, { name: "Chiara Rossi 💖", role: "Atiradora" }], opening: "Você entrou na minha mansão para me trair, mas agora eu não vou deixar você sair da minha vida." },
  { category: "sobrenatural", romanceType: "gl", badge: "GL 💖 • Vampira & Demônia", themeClass: "theme-sobrenatural", specialAppLabel: "Grimório", specialAppTitle: "Grimório Carmesim 🩸", titles: ["A Vampira e a Bruxa (GL)", "Beijo da Condessa (GL)"], partners: [{ name: "Carmilla 🩸", role: "Condessa Vampira" }, { name: "Lilith 🔥", role: "Rainha Demônia" }], opening: "Uma única mordida minha e você será minha para toda a eternidade. Você aceita?" },
  { category: "cod", romanceType: "gl", badge: "GL 💖 • COD & Militar", themeClass: "theme-mafia", specialAppLabel: "Rádio", specialAppTitle: "Cartel Las Almas 💀", titles: ["Valeria Garza (GL)", "Comandante & Espiã (GL)"], partners: [{ name: "Valeria Garza 💖", role: "Líder do Cartel" }, { name: "Kate Laswell 💖", role: "Oficial da CIA" }], opening: "Você apontou uma arma para mim na missão passada, mas nós duas sabemos que você sente." }
];
var stories = [];
var storyIdCounter = 1;

function buildStoryObject(u, title, partner, secondPartner) {
  var seedNum = storyIdCounter++;
  var id = "story_" + seedNum;
  var coverImg = getAIImage(u.badge, seedNum);
  var widgetImg = getAIImage(u.badge, seedNum + 5);
  return {
    id: id, category: u.category, romanceType: u.romanceType, badge: u.badge, title: title,
    desc: "Com " + partner.name + " (" + partner.role + ").",
    cover: coverImg, themeClass: u.themeClass, time: "21:20", date: "modo romance • interativo",
    specialAppLabel: u.specialAppLabel, specialAppTitle: u.specialAppTitle, widgetPhoto: widgetImg,
    notifications: [{ app: "WhatsChat", target: "main", title: partner.name, text: u.opening, time: "Agora" }],
    chats: {
      main: { name: partner.name, role: partner.role, avatar: coverImg, affinity: 65, messages: [{ sender: "received", text: u.opening }], options: [{ text: "Eu quero ficar com você ❤️", love: 15, reply: "Você não faz ideia do quanto eu esperei para ouvir isso." }, { text: "Isso é perigoso demais...", love: -5, reply: "Eu enfrento qualquer perigo se você estiver ao meu lado." }] },
      second: { name: secondPartner.name, role: secondPartner.role, avatar: widgetImg, affinity: 45, messages: [{ sender: "received", text: "Não confie totalmente em " + partner.name + "." }], options: [{ text: "O que você está propondo? 👀", love: 15, reply: "Encontre-me hoje à meia-noite." }] }
    },
    specialChat: { messages: [{ sender: "received", text: "[" + u.specialAppLabel + "]: Canal aberto com " + partner.name + "." }], options: [{ text: "Declarar meu amor ❤️", love: 20, reply: "❤️ Vocês agora estão oficialmente juntos!" }] },
    xdms: [{ sender: "received", text: "Oi... podemos conversar em segredo aqui?" }],
    tweets: [{ id: 1, user: "Fofocas & Trending", handle: "@trend_buzz", text: "URGENTE: Clima intenso entre você e " + partner.name + " em " + title + "! 👀🔥", likes: 4200, retweets: 980, liked: false, retweeted: false, replies: ["@moonchild: Shippo muito ❤️"] }],
    instaPosts: [{ id: 1, user: partner.name, photo: coverImg, likes: 19400, liked: false, caption: title + " 🖤✨", comments: ["Perfeitos demais!! ❤️"] }],
    gallery: [{ label: "Memória 1", src: coverImg }, { label: "Memória 2", src: widgetImg }],
    mail: "<strong>Mensagem Confidencial</strong><p>Assunto: " + title + "</p>",
    notes: "<strong>Segredo:</strong><p>Converse no WhatsChat e mande DMs no XTrends para subir o afeto.</p>"
  };
}

var extraThemes = new Array("Desejo Proibido", "Noite em Seul", "O Pacto", "Segredo da Máfia", "Missão Noturna", "Beijo de Sangue", "Contrato de Amor", "Aliança Sombria", "Chamas Eternas", "Refém do Coração");
var extraSub = new Array("Parte I", "Edição Especial", "Capítulo Secreto", "Versão Estendida", "Meia-Noite", "Sem Limites", "A Revanche", "O Retorno", "Tentação", "Juramento");

for (var loop = 0; loop < 80; loop++) {
  universes.forEach(function(u, idx) {
    var tName = loop === 0 ? u.titles[0] : (extraThemes[(loop + idx) % extraThemes.length] + " • " + extraSub[loop % extraSub.length]);
    var p1 = u.partners[(loop + idx) % u.partners.length];
    var p2 = u.partners[(loop + idx + 1) % u.partners.length];
    stories.push(buildStoryObject(u, tName, p1, p2));
  });
}

function generateInfiniteStory() {
  var pool = currentFilter === 'all' ? universes : universes.filter(function(u) { return u.category === currentFilter || u.romanceType === currentFilter; });
  var u = pool[Math.floor(Math.random() * pool.length)];
  var p1 = u.partners[Math.floor(Math.random() * u.partners.length)];
  var newStory = buildStoryObject(u, "Segredo Proibido #" + storyIdCounter, p1, u.partners[0]);
  stories.unshift(newStory);
  renderHub();
  startStory(newStory.id);
}

function openCreatorModal() { document.getElementById('creator-modal').classList.remove('hidden'); }
function closeCreatorModal() { document.getElementById('creator-modal').classList.add('hidden'); }

function saveCustomStory() {
  var title = document.getElementById('custom-title').value.trim() || "Minha História Secreta";
  var rType = document.getElementById('custom-romance-type').value;
  var partnerName = document.getElementById('custom-partner').value.trim() || "Vesper ❤️";
  var partnerRole = document.getElementById('custom-role').value.trim() || "Meu Amor";
  var themeClass = document.getElementById('custom-theme').value;
  var msg = document.getElementById('custom-msg').value.trim() || "Estava esperando você aparecer...";
  var baseU = universes.find(function(x) { return x.themeClass === themeClass; }) || universes[0];
  var customU = Object.assign({}, baseU, { romanceType: rType, badge: rType.toUpperCase() + " • Personalizada", opening: msg });
  var newStory = buildStoryObject(customU, title, { name: partnerName, role: partnerRole }, baseU.partners[1]);
  stories.unshift(newStory);
  closeCreatorModal();
  renderHub();
  startStory(newStory.id);
}
function switchWATab(tab, btn) {
  document.querySelectorAll('#wa-bottom-tabs button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');

  document.getElementById('chat-list').classList.toggle('hidden', tab !== 'chats');
  document.getElementById('wa-updates-view').classList.toggle('hidden', tab !== 'updates');
  document.getElementById('wa-communities-view').classList.toggle('hidden', tab !== 'communities');
  document.getElementById('wa-calls-view').classList.toggle('hidden', tab !== 'calls');
  document.getElementById('wa-pills').classList.toggle('hidden', tab !== 'chats');
  document.getElementById('wa-new-chat-fab').classList.toggle('hidden', tab !== 'chats');

  var titles = { chats: 'WhatsApp', updates: 'Atualizações', communities: 'Comunidades', calls: 'Chamadas' };
document.getElementById('wa-page-title').textContent = (tab === 'chats') ? '' : (titles[tab] || '');


  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (s && tab === 'updates') {
    document.getElementById('wa-status-avatar').src = s.cover;
    document.getElementById('wa-status-name').textContent = s.chats.main.name;
  }
}

var universeContactsPool = {
  idol: [
    { name: "Junho Park", role: "Manager", msg: "Precisamos conversar sobre os rumores na internet..." },
    { name: "Kang Seojun", role: "NOCTIS • Sênior", msg: "Vi sua apresentação hoje. Nada mal." },
    { name: "Gia", role: "ACE", msg: "Ei! Quer ensaiar comigo depois do horário?" },
    { name: "Rio", role: "Rapper", msg: "Escrevi uma letra nova e lembrei de você." },
    { name: "Seoyeon", role: "Líder", msg: "Não esquece da reunião secreta hoje à noite!" }
  ],
  mafia: [
    { name: "Matteo Rossi", role: "Consigliere", msg: "O Don pediu para eu te entregar este recado." },
    { name: "Elena Bellini", role: "Informante", msg: "Tenho informações sobre a família rival." },
    { name: "Marco Moretti", role: "Irmão do Don", msg: "Tome cuidado em quem você confia aqui dentro." },
    { name: "Sofia Conti", role: "Herdeira", msg: "Nos vemos na festa de gala hoje à noite?" }
  ],
  sobrenatural: [
    { name: "Selene", role: "Bruxa Ancestral", msg: "Senti uma energia poderosa vindo de você." },
    { name: "Kael", role: "Caçador de Sombras", msg: "Fique longe da floresta depois da meia-noite." },
    { name: "Draven", role: "Conde Vampiro", msg: "Um convite especial para o baile de sangue." },
    { name: "Lyra", role: "Oráculo", msg: "Seu destino está ligado a alguém muito perigoso." }
  ],
  cod: [
    { name: "Cap. John Price", role: "Capitão • Task Force 141", msg: "Mantenha o rádio na frequência segura." },
    { name: "Kyle Gaz Garrick", role: "Sargento • 141", msg: "Reforços a caminho da sua posição." },
    { name: "Alejandro Vargas", role: "Forças Especiais", msg: "Bem-vindo(a) a Las Almas. Fique alerta." },
    { name: "Nikto", role: "Operador Spetsnaz", msg: "Tenho um contrato confidencial para você." }
  ]
};

function openWAContactsView() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;

  document.getElementById('chat-list').classList.add('hidden');
  document.getElementById('wa-updates-view').classList.add('hidden');
  document.getElementById('wa-communities-view').classList.add('hidden');
  document.getElementById('wa-calls-view').classList.add('hidden');
  document.getElementById('wa-pills').classList.add('hidden');
  document.getElementById('wa-new-chat-fab').classList.add('hidden');
  document.getElementById('wa-contacts-view').classList.remove('hidden');
  document.getElementById('wa-page-title').textContent = "Nova conversa";

  var pool = universeContactsPool[s.category] || universeContactsPool.idol;
  // Quantos contatos você já conheceu baseado no número de mensagens enviadas na história
  var totalMsgs = 0;
  Object.values(s.chats).forEach(function(c) { totalMsgs += c.messages.length; });
  var unlockedCount = Math.min(pool.length, Math.max(2, Math.floor(totalMsgs / 2)));

  var container = document.getElementById('wa-unlocked-contacts');
  container.innerHTML = '';

  for (var i = 0; i < unlockedCount; i++) {
    (function(person, idx) {
      var item = document.createElement('div');
      item.className = 'chat-item';
      var avatarUrl = getAIImage(person.name + " " + s.badge, idx + 10);
      item.innerHTML = '<img src="' + avatarUrl + '" class="avatar" /><div class="chat-info"><div class="chat-top"><strong>' + person.name + '</strong></div><p>' + person.role + '</p></div>';
      item.onclick = function() {
        var key = "npc_" + idx;
        if (!s.chats[key]) {
          s.chats[key] = {
            name: person.name,
            role: person.role,
            avatar: avatarUrl,
            affinity: 50,
            messages: [{ sender: "received", text: person.msg }],
            options: getNextOptions(idx + 1)
          };
        }
        document.getElementById('wa-contacts-view').classList.add('hidden');
        document.getElementById('wa-pills').classList.remove('hidden');
        document.getElementById('wa-new-chat-fab').classList.remove('hidden');
        renderChatList();
        openChat(key);
      };
      container.appendChild(item);
    })(pool[i], i);
  }

  if (unlockedCount < pool.length) {
    var hint = document.createElement('p');
    hint.style.cssText = "text-align:center; color:#8696a0; font-size:12px; padding:16px;";
    hint.textContent = "🔒 Converse mais na história para conhecer novas pessoas (" + (pool.length - unlockedCount) + " restantes)";
    container.appendChild(hint);
  }
}

function switchSBTab(tab) {
  ['home', 'chatroom', 'me'].forEach(function(t) {
    document.getElementById('sb-view-' + t).classList.toggle('hidden', t !== tab);
    document.getElementById('sb-tab-' + t).classList.toggle('active', t === tab);
  });
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (s) {
    document.getElementById('sb-cover-img').src = s.cover;
    document.getElementById('sb-avatar-img').src = s.widgetPhoto;
    document.getElementById('sb-artist-name').innerHTML = s.chats.main.name + ' <span class="verified">✔</span>';
    document.getElementById('sb-artist-sub').textContent = s.chats.main.role;
    document.getElementById('sb-me-cover').src = s.cover;
    document.getElementById('sb-me-avatar').src = s.widgetPhoto;
  }
}

function answerFanQuestion() {
  document.getElementById('sb-fan-question-box').classList.add('hidden');
  sendBubbleText("Respondendo à Bianca: Vocês são o motivo do meu sorriso hoje! ♡", 15, "Os fãs foram à loucura com sua resposta! +500 subscribers 🎉");
}

function editStageName() {
  var n = prompt("Novo Stage Name:");
  if (n) {
    document.getElementById('sb-stage-val').textContent = n + " ›";
    document.getElementById('sb-me-name').textContent = n;
  }
}

function changeSBPhoto(e, type) {
  var f = e.target.files[0];
  if (!f) return;
  var r = new FileReader();
  r.onload = function(ev) {
    if (type === 'avatar') document.getElementById('sb-me-avatar').src = ev.target.result;
    else document.getElementById('sb-me-cover').src = ev.target.result;
  };
  r.readAsDataURL(f);
}

function switchXSub(tab) {
  document.getElementById('x-tab-foryou').classList.toggle('active', tab === 'foryou');
  document.getElementById('x-tab-mentions').classList.toggle('active', tab === 'mentions');
  document.getElementById('x-compose-area').classList.toggle('hidden', tab === 'mentions');
  var feed = document.getElementById('xtrends-feed');
  if (tab === 'mentions') {
    var s = stories.find(function(x) { return x.id === currentStoryId; });
    feed.innerHTML = '<div class="tweet"><strong>@fan_oficial <small>replied to you</small></strong><p>RESPONDE A MINHA NOTIFICAÇÃO EU IMPLORO 😭❤️</p></div>' +
                     '<div class="tweet"><strong>@noctis_files <small>replied to you</small></strong><p>Gente o flagra de vocês dois juntos ontem no backstage!! 👀🔥</p></div>' +
                     '<div class="tweet"><strong>' + s.chats.main.name + ' <small>mentioned you</small></strong><p>Olha sua DM agora... preciso falar com você. ❤️</p></div>';
  } else {
    renderXTrends();
  }
}
function renderHub() {
  var grid = document.getElementById('stories-grid');
  grid.innerHTML = '';
  var filtered = stories.filter(function(s) {
    var matchCat = currentFilter === 'all' || s.category === currentFilter || s.romanceType === currentFilter;
    var matchText = s.title.toLowerCase().indexOf(currentSearch) !== -1 || s.desc.toLowerCase().indexOf(currentSearch) !== -1 || s.badge.toLowerCase().indexOf(currentSearch) !== -1;
    return matchCat && matchText;
  });

  var slice = filtered.slice(0, visibleCount);
  slice.forEach(function(s) {
    var card = document.createElement('div');
    card.className = 'story-card';
    card.innerHTML = '<img src="' + s.cover + '" /><div class="story-overlay"><span class="badge-cat">' + s.badge + '</span><h3>' + s.title + '</h3><p>' + s.desc + '</p></div>';
    card.onclick = function() { startStory(s.id); };
    grid.appendChild(card);
  });

  if (filtered.length > visibleCount) {
    var moreBtn = document.createElement('button');
    moreBtn.className = 'btn-infinite';
    moreBtn.style.gridColumn = '1 / -1';
    moreBtn.style.marginTop = '10px';
    moreBtn.textContent = 'Carregar mais histórias (' + (filtered.length - visibleCount) + ' restantes)...';
    moreBtn.onclick = function() { visibleCount += 12; renderHub(); };
    grid.appendChild(moreBtn);
  }
}

function filterStories(cat, btn) {
  currentFilter = cat;
  visibleCount = 12;
  document.querySelectorAll('.pill').forEach(function(p) { p.classList.remove('active'); });
  btn.classList.add('active');
  
  renderHub();
}

function searchStories(val) { currentSearch = val.toLowerCase().trim(); visibleCount = 12; renderHub(); }
function getRelationshipLabel(score) { return score >= 90 ? "Namorados 💍" : score >= 75 ? "Apaixonados ❤️" : "Flerte Intenso 💕"; }

function updateGlobalAffinity() {
  var s = stories.find(function(item) { return item.id === currentStoryId; });
  var chars = Object.values(s.chats);
  var maxLove = Math.max.apply(null, chars.map(function(c) { return c.affinity; }));
  document.getElementById('home-status-rel').textContent = "❤️ Afeto: " + maxLove + "%";
   var affEl = document.getElementById('chat-affinity');
  if (affEl && activeContact && s.chats[activeContact]) affEl.textContent = "❤️ " + s.chats[activeContact].affinity + "%";

}

function startStory(storyId) {
  currentStoryId = storyId;
  var s = stories.find(function(item) { return item.id === storyId; });
  document.getElementById('phone-container').className = s.themeClass;
  document.getElementById('lock-subtitle').textContent = s.badge;
  document.getElementById('home-widget-photo').src = s.widgetPhoto;
  document.getElementById('name-app-2').textContent = s.specialAppLabel;
  document.getElementById('special-app-title').textContent = s.specialAppTitle;
  updateGlobalAffinity();
  var notifContainer = document.getElementById('lock-notifications');
  notifContainer.innerHTML = '';
  s.notifications.forEach(function(n) {
    var div = document.createElement('div');
    div.className = 'notif-card';
    div.innerHTML = '<div class="notif-header"><span>' + n.app + '</span><span>' + n.time + '</span></div><strong>' + n.title + '</strong><p>' + n.text + '</p>';
    div.onclick = function() { openApp('whatschat', n.target); };
    notifContainer.appendChild(div);
  });
  renderChatList(); renderSpecialChat(); renderXTrends(); renderXDM(); renderInstasnap(); renderGallery();
  document.getElementById('mail-content').innerHTML = '<div class="card-box">' + s.mail + '</div>';
  document.getElementById('notes-content').innerHTML = '<div class="card-box">' + s.notes + '</div>';
  showScreen('screen-lock');
}

function renderChatList() {
  var s = stories.find(function(item) { return item.id === currentStoryId; });
  var chatList = document.getElementById('chat-list');
  chatList.innerHTML = '';
  Object.keys(s.chats).forEach(function(key) {
    var c = s.chats[key];
    var item = document.createElement('div');
    item.className = 'chat-item';
    item.innerHTML = '<img src="' + c.avatar + '" class="avatar" /><div class="chat-info"><div class="chat-top"><strong>' + c.name + '</strong><span>21:20</span></div><p>' + c.messages[c.messages.length - 1].text + '</p></div><span class="unread">❤️ ' + c.affinity + '%</span>';
    item.onclick = function() { openChat(key); };
    chatList.appendChild(item);
  });

  var footer = document.createElement('div');
  footer.style.cssText = "text-align:center; padding: 20px 16px; color: #8696a0; font-size: 11px; line-height: 1.6;";
  footer.innerHTML = 'Mantenha uma conversa pressionada para ver mais opções<br/>🔒 Suas mensagens pessoais são <span style="color:#25d366;">criptografadas de ponta a ponta</span>';
  chatList.appendChild(footer);
}

function openChat(cid) {
  activeContact = cid;
  var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[cid];
  document.getElementById('chat-title').textContent = ch.name;
  document.getElementById('chat-list').classList.add('hidden');
  document.getElementById('wa-search-bar').classList.add('hidden');
  document.getElementById('wa-pills').classList.add('hidden');
  document.getElementById('wa-new-chat-fab').classList.add('hidden');
  document.getElementById('wa-bottom-tabs').classList.add('hidden');
  document.getElementById('chat-room').classList.remove('hidden');
  renderChatMessages();
}

function goBack() {
  var contactsView = document.getElementById('wa-contacts-view');
  if (contactsView && !contactsView.classList.contains('hidden')) {
    contactsView.classList.add('hidden');
    document.getElementById('chat-list').classList.remove('hidden');
    document.getElementById('wa-search-bar').classList.remove('hidden');
    document.getElementById('wa-pills').classList.remove('hidden');
    document.getElementById('wa-new-chat-fab').classList.remove('hidden');
    document.getElementById('chat-title').textContent = 'WhatsApp';
    return;
  }
  if (activeContact) {
    activeContact = null;
    document.getElementById('chat-list').classList.remove('hidden');
    document.getElementById('wa-search-bar').classList.remove('hidden');
    document.getElementById('wa-pills').classList.remove('hidden');
    document.getElementById('wa-new-chat-fab').classList.remove('hidden');
    document.getElementById('wa-bottom-tabs').classList.remove('hidden');
    document.getElementById('chat-room').classList.add('hidden');
    document.getElementById('chat-title').textContent = 'WhatsApp';
    renderChatList();
  } else if (currentScreen !== 'screen-home' && currentScreen !== 'screen-lock' && currentScreen !== 'screen-hub') {
    goHome();
  }
}

function renderXTrends() {
  var s = stories.find(function(item) { return item.id === currentStoryId; });
  var feed = document.getElementById('xtrends-feed');
  feed.innerHTML = '';
  s.tweets.forEach(function(t) {
    var div = document.createElement('article');
    div.className = 'tweet';
    var repliesHtml = t.replies.map(function(r) { return '<div>' + r + '</div>'; }).join('');
    div.innerHTML = '<strong>' + t.user + ' <small style="color:#64748b">' + t.handle + '</small></strong><p>' + t.text + '</p><div class="tweet-actions"><button onclick="toggleReplyBox(' + t.id + ')">💬 ' + t.replies.length + '</button><button class="' + (t.retweeted ? 'retweeted' : '') + '" onclick="toggleRetweet(' + t.id + ')">🔁 ' + t.retweets + '</button><button class="' + (t.liked ? 'liked' : '') + '" onclick="toggleLikeTweet(' + t.id + ')">❤️ ' + t.likes + '</button></div><div class="tweet-replies-list">' + repliesHtml + '</div><div id="reply-box-' + t.id + '" class="reply-inline hidden"><input type="text" id="reply-input-' + t.id + '" placeholder="Responder..." /><button onclick="submitTweetReply(' + t.id + ')">Enviar</button></div>';
    feed.appendChild(div);
  });
}

function postNewTweet() {
  var input = document.getElementById('new-tweet-text');
  if (!input.value.trim()) return;
  var text = input.value.trim(); input.value = '';
  var s = stories.find(function(item) { return item.id === currentStoryId; });
  var newTweet = { id: Date.now(), user: "Você", handle: "@voce_oficial", text: text, likes: 1, retweets: 0, liked: true, retweeted: false, replies: [] };
  s.tweets.unshift(newTweet); renderXTrends();
  setTimeout(function() { newTweet.likes += 142; newTweet.retweets += 38; newTweet.replies.push("<strong>" + s.chats.main.name + ":</strong> Eu li isso... me chama na DM agora 👀❤️"); s.chats.main.affinity = Math.min(100, s.chats.main.affinity + 5); updateGlobalAffinity(); renderXTrends(); }, 800);
}

function toggleLikeTweet(id) { var t = stories.find(function(x) { return x.id === currentStoryId; }).tweets.find(function(x) { return x.id === id; }); t.liked = !t.liked; t.likes += t.liked ? 1 : -1; renderXTrends(); }
function toggleRetweet(id) { var t = stories.find(function(x) { return x.id === currentStoryId; }).tweets.find(function(x) { return x.id === id; }); t.retweeted = !t.retweeted; t.retweets += t.retweeted ? 1 : -1; renderXTrends(); }
function toggleReplyBox(id) { document.getElementById('reply-box-' + id).classList.toggle('hidden'); }
function submitTweetReply(id) { var input = document.getElementById('reply-input-' + id); if (!input.value.trim()) return; var t = stories.find(function(x) { return x.id === currentStoryId; }).tweets.find(function(x) { return x.id === id; }); t.replies.push("<strong>Você:</strong> " + input.value.trim()); renderXTrends(); }
function toggleXTab() { isXDMOpen = !isXDMOpen; document.getElementById('x-timeline-view').classList.toggle('hidden', isXDMOpen); document.getElementById('x-dm-view').classList.toggle('hidden', !isXDMOpen); document.getElementById('x-dm-toggle').textContent = isXDMOpen ? "📰 Feed" : "✉️ DMs"; }
function renderXDM() { var s = stories.find(function(x) { return x.id === currentStoryId; }); var box = document.getElementById('x-dm-messages'); box.innerHTML = ''; s.xdms.forEach(function(m) { var d = document.createElement('div'); d.className = 'msg ' + m.sender; d.textContent = m.text; box.appendChild(d); }); }
function sendXDM() { var input = document.getElementById('x-dm-input'); if (!input.value.trim()) return; var txt = input.value.trim(); input.value = ''; var s = stories.find(function(x) { return x.id === currentStoryId; }); s.xdms.push({ sender: 'sent', text: txt }); s.chats.main.affinity = Math.min(100, s.chats.main.affinity + 5); updateGlobalAffinity(); renderXDM(); setTimeout(function() { s.xdms.push({ sender: 'received', text: s.chats.main.name + ": Adorei sua DM secreta ❤️" }); renderXDM(); }, 700); }
function renderInstasnap() { var s = stories.find(function(x) { return x.id === currentStoryId; }); var feed = document.getElementById('instasnap-feed'); feed.innerHTML = ''; s.instaPosts.forEach(function(p) { feed.innerHTML += '<div class="insta-post"><strong>' + p.user + '</strong><img src="' + p.photo + '" class="insta-photo" /><div class="insta-btns"><button onclick="likeInstaPost(' + p.id + ')">' + (p.liked ? '❤️' : '🤍') + '</button><button onclick="commentInstaPost(' + p.id + ')">💬</button></div><p><strong>' + p.likes + ' curtidas</strong></p><p>' + p.caption + '</p></div>'; }); }
function likeInstaPost(id) { var p = stories.find(function(x) { return x.id === currentStoryId; }).instaPosts.find(function(x) { return x.id === id; }); p.liked = !p.liked; p.likes += p.liked ? 1 : -1; renderInstasnap(); }
function commentInstaPost(id) { var txt = prompt("Seu comentário:"); if (!txt) return; var p = stories.find(function(x) { return x.id === currentStoryId; }).instaPosts.find(function(x) { return x.id === id; }); p.comments.push("Você: " + txt); renderInstasnap(); }
function openInstaPostModal() { document.getElementById('insta-modal').classList.remove('hidden'); }
function closeInstaPostModal() { document.getElementById('insta-modal').classList.add('hidden'); }
function publishInstaPost() { var s = stories.find(function(x) { return x.id === currentStoryId; }); var cap = document.getElementById('insta-caption-input').value.trim() || "Momentos ✨"; s.instaPosts.unshift({ id: Date.now(), user: "Você", photo: s.widgetPhoto, likes: 850, liked: true, caption: cap, comments: [] }); closeInstaPostModal(); renderInstasnap(); }
function renderGallery() { var s = stories.find(function(x) { return x.id === currentStoryId; }); var gal = document.getElementById('gallery-grid'); gal.innerHTML = ''; s.gallery.forEach(function(g) { gal.innerHTML += '<div class="photo-card"><small>' + g.label + '</small><img src="' + g.src + '" /></div>'; }); }
function uploadGalleryPhoto(e) { var f = e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function(ev) { stories.find(function(x) { return x.id === currentStoryId; }).gallery.unshift({ label: "Nova", src: ev.target.result }); renderGallery(); }; r.readAsDataURL(f); }
function renderRelationships() { var s = stories.find(function(x) { return x.id === currentStoryId; }); var c = document.getElementById('relationships-list'); c.innerHTML = ''; Object.keys(s.chats).forEach(function(k) { var ch = s.chats[k]; c.innerHTML += '<div class="rel-card"><div class="rel-header"><strong>' + ch.name + '</strong><span class="rel-status">' + getRelationshipLabel(ch.affinity) + '</span></div><div class="rel-bar-bg"><div class="rel-bar-fill" style="width:' + ch.affinity + '%"></div></div><button class="rel-action-btn" onclick="openApp(\'whatschat\', \'' + k + '\')">Chat 💬</button></div>'; }); }
function showScreen(id) { document.querySelectorAll('.screen').forEach(function(s) { s.classList.remove('active'); }); document.getElementById(id).classList.add('active'); currentScreen = id; }
function exitToHub() { showScreen('screen-hub'); }
function goHome() { activeContact = null; document.getElementById('chat-list').classList.remove('hidden'); document.getElementById('chat-room').classList.add('hidden'); renderChatList(); updateGlobalAffinity(); showScreen('screen-home'); }
function goBack() {
  var contactsView = document.getElementById('wa-contacts-view');
  if (contactsView && !contactsView.classList.contains('hidden')) {
    contactsView.classList.add('hidden');
    document.getElementById('chat-list').classList.remove('hidden');
    document.getElementById('wa-pills').classList.remove('hidden');
    document.getElementById('wa-new-chat-fab').classList.remove('hidden');
    document.getElementById('wa-page-title').textContent = 'WhatsApp';
    return;
  }
  if (activeContact) {
    activeContact = null;
    document.getElementById('chat-list').classList.remove('hidden');
    document.getElementById('chat-room').classList.add('hidden');
  } else if (currentScreen !== 'screen-home' && currentScreen !== 'screen-lock' && currentScreen !== 'screen-hub') {
    goHome();
  }
}

function openApp(app, cid) {
  if (app === 'relacionamentos') renderRelationships();
  if (app === 'special') switchSBTab('home');
  showScreen('app-' + app);
   if (app === 'whatschat' && cid) openChat(cid);
}
function openChat(cid) { activeContact = cid; var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[cid]; document.getElementById('chat-title').textContent = ch.name; document.getElementById('chat-list').classList.add('hidden'); document.getElementById('chat-room').classList.remove('hidden'); renderChatMessages(); }
function renderChatMessages() { var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[activeContact]; var box = document.getElementById('messages-box'); var rep = document.getElementById('quick-replies'); box.innerHTML = ''; ch.messages.forEach(function(m) { var d = document.createElement('div'); d.className = 'msg ' + m.sender; d.textContent = m.text; box.appendChild(d); }); rep.innerHTML = ''; ch.options.forEach(function(o) { var b = document.createElement('button'); b.textContent = o.text; b.onclick = function() { sendChatMessage(o.text, o.love, o.reply); }; rep.appendChild(b); }); }
function getSmartReply(userText, charName, role) {
  var t = userText.toLowerCase();
  if (t.indexOf("amo") !== -1 || t.indexOf("amor") !== -1 || t.indexOf("paixão") !== -1) {
    return "Meu coração disparou lendo isso... Eu também sou completamente apaixonado(a) por você. ❤️";
  }
  if (t.indexOf("beijo") !== -1 || t.indexOf("beijar") !== -1 || t.indexOf("saudade") !== -1) {
    return "Vem me encontrar agora... Não aguento mais ficar longe de você nem mais um segundo. 🔥💋";
  }
  if (t.indexOf("segredo") !== -1 || t.indexOf("esconder") !== -1 || t.indexOf("ninguém") !== -1) {
    return "Nosso segredo está seguro comigo. Mas confesso que queria gritar pro mundo inteiro que você é meu(minha). 🔒";
  }
  if (t.indexOf("ciúme") !== -1 || t.indexOf("outro") !== -1 || t.indexOf("outra") !== -1) {
    return "Não precisa ter ciúmes de ninguém... Meu olhar só pertence a você, desde o primeiro dia. 👀❤️";
  }
  if (t.indexOf("encontro") !== -1 || t.indexOf("sair") !== -1 || t.indexOf("hoje") !== -1) {
    return "Fechado! Passo para te buscar às 23h. Esteja pronto(a), vai ser uma noite inesquecível. ✨";
  }
  var randomReplies = new Array(
    "Você sempre sabe exatamente como mexer comigo... O que você quer fazer agora? ❤️",
    "Como " + role + ", eu nunca baixei a guarda para ninguém... até você aparecer na minha vida.",
    "Fala mais... adoro quando você toma a iniciativa assim. 👀🔥",
    "Se descobrirem o que estamos conversando aqui, vai dar o que falar... mas eu não me importo. 😈❤️"
  );
  return randomReplies[Math.floor(Math.random() * randomReplies.length)];
}

function getNextOptions(stepCount) {
  var sets = [
    [
      { text: "Quero te encontrar hoje à noite 🔥", love: 15, reply: "Passo aí às 23h em ponto. Não se atrase! 💋" },
      { text: "Tenho ciúmes quando olham pra você 👀", love: 10, reply: "Eu só tenho olhos para você, meu bem. ❤️" }
    ],
    [
      { text: "Me dá um beijo logo... 💋", love: 20, reply: "Considera feito... agora você não escapa mais de mim. ❤️🔥" },
      { text: "Vamos manter isso em segredo por enquanto 🔒", love: 10, reply: "Combinado. Só nós dois sabemos o que acontece quando as luzes apagam." }
    ],
    [
      { text: "Você é o amor da minha vida 💍", love: 25, reply: "💍 Oficialmente juntos! Nada nem ninguém vai separar a gente." },
      { text: "O que você está escondendo de mim? 🤨", love: -5, reply: "Prometo te contar toda a verdade quando estivermos a sós." }
    ]
  ];
  return sets[stepCount % sets.length];
}
function sendUserMessage() {
  var i = document.getElementById('user-msg-input');
  if (!i.value.trim()) return;
  var t = i.value.trim();
  i.value = '';
  var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[activeContact];
  var reply = getSmartReply(t, ch.name, ch.role);
  sendChatMessage(t, 10, reply);
}

function sendChatMessage(txt, love, rep) {
  var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[activeContact];
  ch.messages.push({ sender: 'sent', text: txt });
  ch.affinity = Math.min(100, Math.max(0, ch.affinity + (love || 0)));
  ch.options = getNextOptions(ch.messages.length);
  updateGlobalAffinity();
  renderChatMessages();
  setTimeout(function() {
    ch.messages.push({ sender: 'received', text: rep });
    renderChatMessages();
  }, 600);
}

function renderSpecialChat() {
  var sp = stories.find(function(x) { return x.id === currentStoryId; }).specialChat;
  var box = document.getElementById('bubble-messages');
  var rep = document.getElementById('bubble-replies');
  box.innerHTML = '';
  sp.messages.forEach(function(m) {
    var d = document.createElement('div');
    d.className = 'msg ' + m.sender;
    d.textContent = m.text;
    box.appendChild(d);
  });
  rep.innerHTML = '';
  sp.options.forEach(function(o) {
    var b = document.createElement('button');
    b.textContent = o.text;
    b.onclick = function() { sendBubbleText(o.text, o.love, o.reply); };
    rep.appendChild(b);
  });
}

function sendBubbleMessage() {
  var i = document.getElementById('bubble-input');
  if (!i.value.trim()) return;
  var t = i.value.trim();
  i.value = '';
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var reply = getSmartReply(t, s.chats.main.name, s.chats.main.role);
  sendBubbleText(t, 10, reply);
}

function sendBubbleText(txt, love, rep) {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  s.specialChat.messages.push({ sender: 'sent', text: txt });
  s.chats.main.affinity = Math.min(100, s.chats.main.affinity + (love || 0));
  s.specialChat.options = getNextOptions(s.specialChat.messages.length);
  updateGlobalAffinity();
  renderSpecialChat();
  setTimeout(function() {
    s.specialChat.messages.push({ sender: 'received', text: rep });
    renderSpecialChat();
  }, 600);
}
function toggleWAMenu() {
  document.getElementById('wa-dropdown-menu').classList.toggle('hidden');
}

function insertActionAsterisks() {
  var inp = document.getElementById('user-msg-input');
  inp.value = inp.value + " *sorri de canto* ";
  inp.focus();
}

function insertHeartEmoji() {
  var inp = document.getElementById('user-msg-input');
  inp.value = inp.value + " ❤️";
  inp.focus();
}

function startFakeCall(type) {
  var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[activeContact];
  if (!ch) return;
  sendChatMessage("📞 Iniciou uma chamada de " + type + "...", 10, "*Atende a chamada com a voz baixa* Estava esperando você me ligar... ❤️");

}

function triggerRoleplayEvent() {
  var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[activeContact];
  if (!ch) return;
  ch.messages.push({
    sender: "received",
    action: "Encosta na porta e olha diretamente nos seus olhos antes de falar.",
    text: "📍 Vamos nos encontrar hoje às 22:00. Não se atrase, temos muito o que conversar a sós."
  });
  renderChatMessages();
}

function sendPhotoInChat(e) {
  var f = e.target.files[0];
  if (!f) return;
  var r = new FileReader();
  r.onload = function(ev) {
    var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[activeContact];
    ch.messages.push({ sender: "sent", text: "📸 [Foto enviada]", photo: ev.target.result });
    renderChatMessages();
    setTimeout(function() {
      ch.messages.push({ sender: "received", action: "Olha para a tela do celular e abre um sorriso imediato.", text: "Você ficou incrível nessa foto... vou salvar agora mesmo. ❤️🔥" });
      renderChatMessages();
    }, 700);
  };
  r.readAsDataURL(f);
}

openChat = function(cid) {
  activeContact = cid;
  var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[cid];
  document.getElementById('wa-main-topbar').classList.add('hidden');
  document.getElementById('wa-search-bar').classList.add('hidden');
  document.getElementById('wa-pills').classList.add('hidden');
  document.getElementById('wa-new-chat-fab').classList.add('hidden');
  document.getElementById('wa-bottom-tabs').classList.add('hidden');
  document.getElementById('chat-list').classList.add('hidden');

  document.getElementById('wa-chat-topbar').classList.remove('hidden');
  document.getElementById('wa-chat-avatar').src = ch.avatar;
  document.getElementById('wa-chat-name').textContent = ch.name;
  document.getElementById('wa-chat-role').textContent = ch.role;
  document.getElementById('chat-room').classList.remove('hidden');
  renderChatMessages();
};

var origGoBack = goBack;
goBack = function() {
  var chatTop = document.getElementById('wa-chat-topbar');
  if (chatTop && !chatTop.classList.contains('hidden')) {
    activeContact = null;
    chatTop.classList.add('hidden');
    document.getElementById('chat-room').classList.add('hidden');
    document.getElementById('wa-main-topbar').classList.remove('hidden');
    document.getElementById('wa-search-bar').classList.remove('hidden');
    document.getElementById('wa-pills').classList.remove('hidden');
    document.getElementById('wa-new-chat-fab').classList.remove('hidden');
    document.getElementById('wa-bottom-tabs').classList.remove('hidden');
    document.getElementById('chat-list').classList.remove('hidden');
    document.getElementById('wa-page-title').textContent = '';
    renderChatList();
    return;
  }
  origGoBack();
  document.getElementById('wa-page-title').textContent = '';
};

renderChatMessages = function() {
  var ch = stories.find(function(x) { return x.id === currentStoryId; }).chats[activeContact];
  var box = document.getElementById('messages-box');
  var rep = document.getElementById('quick-replies');
  box.innerHTML = '';
  ch.messages.forEach(function(m) {
    var d = document.createElement('div');
    d.className = 'msg ' + m.sender;
    var html = '';
    if (m.action) {
      html += '<div style="font-style:italic; color:#94a3b8; font-size:12px; margin-bottom:4px;">' + m.action + '</div>';
    }
    if (m.photo) {
      html += '<img src="' + m.photo + '" style="width:100%; border-radius:8px; margin-bottom:4px;" />';
    }
    html += '<div>' + m.text + ' <span style="font-size:10px; opacity:0.6; float:right; margin-left:8px; margin-top:4px;">21:21 ✓✓</span></div>';
    d.innerHTML = html;
    box.appendChild(d);
  });
  box.scrollTop = box.scrollHeight;
  rep.innerHTML = '';
  ch.options.forEach(function(o) {
    var b = document.createElement('button');
    b.textContent = o.text;
    b.onclick = function() { sendChatMessage(o.text, o.love, o.reply); };
    rep.appendChild(b);
  });
};
function openCharacterCamera() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var charName = s.chats.main.name;
  document.getElementById('wa-cam-title').textContent = "Câmera • " + charName + " 📸";
  document.getElementById('wa-cam-caption').textContent = "Carregando foto exclusiva de " + charName + "...";
  document.getElementById('wa-camera-modal').classList.remove('hidden');

  var cat = (s.romanceType === "gl") ? "waifu" : "husbando";
  var api = "https://" + ["nekos", "best"].join(".") + "/api/v2/" + cat;
  fetch(api).then(function(r) { return r.json(); }).then(function(d) {
    var url = d && d.results && d.results[0] && d.results[0].url;
    if (url) {
      document.getElementById('wa-cam-photo').src = url;
      document.getElementById('wa-cam-caption').textContent = "Registro exclusivo capturado agora ✨";
    }
  }).catch(function() {
    document.getElementById('wa-cam-photo').src = s.cover;
    document.getElementById('wa-cam-caption').textContent = "Foto salva do perfil ✨";
  });
}
var statusTimer = null;

function openWAStatusViewer() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var mainChar = s.chats.main;

  document.getElementById('wa-viewer-avatar').src = mainChar.avatar;
  document.getElementById('wa-viewer-name').textContent = mainChar.name;
  document.getElementById('wa-viewer-photo').src = s.widgetPhoto || s.cover;
  document.getElementById('wa-viewer-caption').textContent = "Pensando em você hoje... ❤️✨";

  var viewer = document.getElementById('wa-status-viewer');
  var bar = document.getElementById('wa-status-progress');
  bar.style.transition = 'none';
  bar.style.width = '0%';
  viewer.classList.remove('hidden');

  setTimeout(function() {
    bar.style.transition = 'width 6s linear';
    bar.style.width = '100%';
  }, 50);

  clearTimeout(statusTimer);
  statusTimer = setTimeout(function() {
    closeWAStatusViewer();
  }, 6100);
}

function closeWAStatusViewer() {
  clearTimeout(statusTimer);
  document.getElementById('wa-status-viewer').classList.add('hidden');
}

function replyToWAStatus() {
  var inp = document.getElementById('wa-status-reply-input');
  var txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';
  closeWAStatusViewer();
  openChat('main');
  sendChatMessage("💬 Respondeu ao seu status: " + txt, 15, "*Abre um sorriso assim que vê sua resposta no status* Você viu meu status? Estava mesmo esperando você falar comigo... ❤️");
}
var fanPoolsByCategory = {
  idol: [
    { user: "萌萌", orig: "人呢?? 🥺", pt: "Cadê você?? 🥺", color: "#f472b6" },
    { user: "서아", orig: "버블 방 너무 조용해요~", pt: "A sala do Bubble está tão quietinha~", color: "#a855f7" },
    { user: "lucas", orig: "noticias por favor", pt: "Notícias por favor!", color: "#38bdf8" },
    { user: "Bam", orig: "คัมแบ็คเมื่อไหร่ 🎵", pt: "Quando vai ser o comeback? 🎵", color: "#fbbf24" },
    { user: "Pixie", orig: "listening to your album on repeat T_T", pt: "Ouvindo seu álbum no repeat T_T", color: "#c084fc" },
    { user: "Hana", orig: "오늘 무대 진짜 최고였어요!! ❤️", pt: "O palco de hoje foi realmente o melhor!! ❤️", color: "#fb7185" }
  ],
  mafia: [
    { user: "Viper_IT", orig: "Il carico è arrivato al porto.", pt: "A carga chegou ao porto.", color: "#d97706" },
    { user: "Silenzio", orig: "Attento ai traditori stasera...", pt: "Cuidado com os traidores esta noite...", color: "#dc2626" },
    { user: "Nero", orig: "La famiglia aspetta il tuo ordine.", pt: "A família aguarda a sua ordem.", color: "#52525b" },
    { user: "BellaM", orig: "Ci vediamo al casinò alle 23? 🥂", pt: "Nos vemos no cassino às 23h? 🥂", color: "#eab308" },
    { user: "Shadow", orig: "Nobody crosses the Don and walks away.", pt: "Ninguém cruza o caminho do Don e sai ileso.", color: "#991b1b" }
  ],
  sobrenatural: [
    { user: "Noctis", orig: "La luna rossa sorge stanotte 🩸", pt: "A lua de sangue nasce esta noite 🩸", color: "#991b1b" },
    { user: "Lilith_X", orig: "Shadows are whispering your name...", pt: "As sombras estão sussurrando o seu nome...", color: "#7e22ce" },
    { user: "Kaelen", orig: "The hunters are near the castle.", pt: "Os caçadores estão perto do castelo.", color: "#be123c" },
    { user: "Morrigan", orig: "Il patto è stato sigillato 🔥", pt: "O pacto foi selado 🔥", color: "#b91c1c" },
    { user: "Elara", orig: "Be careful after midnight...", pt: "Tome cuidado depois da meia-noite...", color: "#6d28d9" }
  ],
  cod: [
    { user: "Bravo_6", orig: "Going dark. Eyes on target.", pt: "Entrando no escuro. Olhos no alvo.", color: "#10b981" },
    { user: "Roach", orig: "Extraction chopper ready in 5 mikes.", pt: "Helicóptero de extração pronto em 5 minutos.", color: "#059669" },
    { user: "Valkyrie", orig: "Enemy patrol spotted near sector 4.", pt: "Patrulha inimiga avistada perto do setor 4.", color: "#3b82f6" },
    { user: "Sniper_01", orig: "I've got your six, Lieutenant.", pt: "Estou cobrindo suas costas, Tenente.", color: "#047857" },
    { user: "Kestrel", orig: "Comms are encrypted. Speak freely.", pt: "Comunicações criptografadas. Fale livremente.", color: "#1d4ed8" }
  ]
};

var fanQuestionsByCategory = {
  idol: [
    { name: "Bianca", q: "Rolou algo engraçado com o grupo esses dias? Conta ☕" },
    { name: "Mina", q: "Qual música você não consegue parar de ouvir hoje? 🎧" },
    { name: "Duda", q: "Quando vai fazer live de madrugada com a gente? 🥺" }
  ],
  mafia: [
    { name: "Informante", q: "Qual será o próximo passo contra a família rival? 🥃" },
    { name: "Enzo", q: "Podemos confiar na nova aliança de Milão? 🔫" }
  ],
  sobrenatural: [
    { name: "Oráculo", q: "Você vai proteger o segredo antes da lua cheia? 🌙" },
    { name: "Astaroth", q: "O que você faria pela imortalidade? 🩸" }
  ],
  cod: [
    { name: "Central 141", q: "Qual é o status da missão na zona de perigo? 💀" },
    { name: "Gaz", q: "A equipe aguarda suas coordenadas para avançar. 🪖" }
  ]
};

function translateBubble(btn) {
  var ptText = btn.getAttribute('data-pt');
  var wrapper = btn.parentElement;
  var textEl = wrapper.querySelector('.fan-msg-text');
  if (textEl && ptText) {
    textEl.textContent = ptText;
    btn.textContent = "✓ Traduzido";
    btn.style.color = "#64748b";
  }
}

function loadMoreFanBubbles() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var pool = fanPoolsByCategory[s.category] || fanPoolsByCategory.idol;
  var randomFan = pool[Math.floor(Math.random() * pool.length)];
  s.specialChat.messages.push({
    sender: "fan",
    user: randomFan.user,
    text: randomFan.orig,
    pt: randomFan.pt,
    time: "Agora",
    color: randomFan.color
  });
  renderSpecialChat();
}
var origSwitchSB = switchSBTab;
switchSBTab = function(tab) {
  origSwitchSB(tab);
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var isChat = (tab === 'chatroom');
  document.getElementById('sb-chatroom-sub').classList.toggle('hidden', !isChat);
  document.getElementById('sb-online-pill').classList.toggle('hidden', isChat);
  document.getElementById('sb-dots-btn').classList.toggle('hidden', !isChat);

  if (s && isChat) {
    var firstName = s.chats.main.name.split(' ')[0];
    document.getElementById('special-app-title').textContent = firstName + "'s Fan Chatroom ♡";
  } else if (s) {
    document.getElementById('special-app-title').textContent = s.specialAppTitle;
  }
};

renderSpecialChat = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var sp = s.specialChat;
  var box = document.getElementById('bubble-messages');
  var rep = document.getElementById('bubble-replies');

  var stageHost = ["images", "unsplash", "com"].join(".");
  var stageUrl = "https://" + stageHost + "/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=600&q=85";
  box.style.background = "linear-gradient(to bottom, rgba(233,213,255,0.78), rgba(216,180,254,0.85)), url('" + stageUrl + "') center / cover no-repeat";

  if (!sp.seeded) {
    sp.seeded = true;
    var pool = (fanPoolsByCategory[s.category] || fanPoolsByCategory.idol).slice();
    pool.sort(function() { return 0.5 - Math.random(); });
    var chosenFans = pool.slice(0, 4);
    var times = ["15:03", "15:09", "15:18", "15:29"];

    sp.messages = chosenFans.map(function(f, idx) {
      return {
        sender: "fan",
        user: f.user,
        text: f.orig,
        pt: f.pt,
        time: times[idx] || "15:30",
        color: f.color
      };
    });

    var qPool = fanQuestionsByCategory[s.category] || fanQuestionsByCategory.idol;
    var chosenQ = qPool[Math.floor(Math.random() * qPool.length)];
    var qBox = document.getElementById('sb-fan-question-box');
    if (qBox) {
      qBox.classList.remove('hidden');
      qBox.querySelector('strong').textContent = chosenQ.name;
      document.getElementById('sb-fan-q-text').textContent = chosenQ.q;
    }
  }

  box.innerHTML = '';
  sp.messages.forEach(function(m) {
    if (m.sender === 'fan') {
      var row = document.createElement('div');
      row.style.cssText = "display:flex; align-items:flex-start; gap:8px; margin-bottom:6px;";
      var safePt = (m.pt || m.text).replace(/"/g, '&quot;');
      row.innerHTML =
        '<div style="width:30px; height:30px; border-radius:50%; background:' + (m.color || '#c084fc') + '; color:#fff; font-size:12px; font-weight:bold; display:flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:2px;">' + m.user.charAt(0).toUpperCase() + '</div>' +
        '<div style="max-width:76%;">' +
          '<div style="font-size:11px; color:#475569; font-weight:600; margin-bottom:2px;">' + m.user + '</div>' +
          '<div style="display:flex; align-items:flex-end; gap:5px;">' +
            '<div style="background:#ffffff; color:#1e293b; padding:7px 11px; border-radius:4px 14px 14px 14px; font-size:13px; box-shadow:0 1px 3px rgba(0,0,0,0.08);">' +
              '<span class="fan-msg-text">' + m.text + '</span>' +
            '</div>' +
            '<span style="font-size:9px; color:#64748b;">' + (m.time || '15:29') + '</span>' +
          '</div>' +
          '<button data-pt="' + safePt + '" onclick="translateBubble(this)" style="background:none; border:none; color:#7e22ce; font-size:11px; font-weight:600; padding:2px 0; cursor:pointer;">🌐 Traduzir</button>' +
        '</div>';
      box.appendChild(row);
    } else {
      var d = document.createElement('div');
      d.className = 'msg ' + m.sender;
      d.style.background = (m.sender === 'sent') ? '#9333ea' : '#ffffff';
      d.style.color = (m.sender === 'sent') ? '#ffffff' : '#1e293b';
      d.textContent = m.text;
      box.appendChild(d);
    }
  });
  box.scrollTop = box.scrollHeight;

  rep.innerHTML = '';
  sp.options.forEach(function(o) {
    var b = document.createElement('button');
    b.textContent = o.text;
    b.onclick = function() { sendBubbleText(o.text, o.love, o.reply); };
    rep.appendChild(b);
  });
};

var activeSMSIndex = 0;

function renderSMSApp() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;

  if (!s.smsThreads) {
    s.smsThreads = [
      {
        sender: "Número Desconhecido",
        badge: "🔒",
        time: "21:18",
        msgs: [
          { from: "them", text: "Não conte para ninguém que eu te mandei isso... " + s.chats.main.name + " está tentando falar com você o dia inteiro." }
        ]
      },
      {
        sender: s.chats.main.name + " (SMS)",
        badge: "💬",
        time: "19:45",
        msgs: [
          { from: "them", text: "Se você não responder no WhatsApp, vou aparecer aí pessoalmente hoje à noite. ❤️" }
        ]
      },
      {
        sender: "Alerta VIP • 8842",
        badge: "🔔",
        time: "Ontem",
        msgs: [
          { from: "them", text: "Código de acesso privado: 4920. Sua agenda secreta desta semana foi atualizada." }
        ]
      }
    ];
  }

  document.getElementById('sms-list').classList.remove('hidden');
  document.getElementById('sms-room').classList.add('hidden');

  var list = document.getElementById('sms-list');
  list.innerHTML = '';
  s.smsThreads.forEach(function(th, idx) {
    var lastMsg = th.msgs[th.msgs.length - 1].text;
    var row = document.createElement('div');
    row.style.cssText = "display:flex; align-items:center; gap:12px; padding:12px 16px; border-bottom:1px solid #f1f5f9; cursor:pointer;";
    row.innerHTML =
      '<div style="width:42px; height:42px; border-radius:50%; background:#e2e8f0; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">' + th.badge + '</div>' +
      '<div style="flex:1; min-width:0;">' +
        '<div style="display:flex; justify-content:space-between; margin-bottom:2px;"><strong style="font-size:14px; color:#0f172a;">' + th.sender + '</strong><span style="font-size:11px; color:#64748b;">' + th.time + ' ›</span></div>' +
        '<p style="font-size:12.5px; color:#64748b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin:0;">' + lastMsg + '</p>' +
      '</div>';
    row.onclick = function() { openSMSThread(idx); };
    list.appendChild(row);
  });
}

function openSMSThread(idx) {
  activeSMSIndex = idx;
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var th = s.smsThreads[idx];

  document.getElementById('sms-list').classList.add('hidden');
  document.getElementById('sms-room').classList.remove('hidden');
  document.getElementById('sms-sender-title').textContent = th.sender;

  var box = document.getElementById('sms-messages-box');
  box.innerHTML = '';
  th.msgs.forEach(function(m) {
    var d = document.createElement('div');
    d.style.cssText = m.from === 'me'
      ? "align-self:flex-end; background:#007aff; color:#ffffff; padding:9px 14px; border-radius:18px 18px 4px 18px; max-width:78%; font-size:13.5px;"
      : "align-self:flex-start; background:#e9e9eb; color:#000000; padding:9px 14px; border-radius:18px 18px 18px 4px; max-width:78%; font-size:13.5px;";
    d.textContent = m.text;
    box.appendChild(d);
  });
  box.scrollTop = box.scrollHeight;
}

function closeSMSThread() {
  renderSMSApp();
}

function sendSMSReply() {
  var inp = document.getElementById('sms-input');
  var txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var th = s.smsThreads[activeSMSIndex];
  th.msgs.push({ from: 'me', text: txt });
  openSMSThread(activeSMSIndex);
  setTimeout(function() {
    th.msgs.push({ from: 'them', text: "Mensagem recebida. Fique atento(a) ao que vai acontecer hoje à noite... 👀" });
    openSMSThread(activeSMSIndex);
  }, 700);
}

var origOpenAppSMS = openApp;
openApp = function(app, cid) {
  if (app === 'sms') renderSMSApp();
  origOpenAppSMS(app, cid);
};
var infiniteFanFirstNames = [
  "Mina", "Lucas", "Yuna", "Sofia", "Hana", "Mateo", "Gabi", "Sora", "Kaito", "Bianca",
  "Haru", "Leticia", "Jisoo", "Noah", "Chloe", "Ren", "Duda", "Nayeon", "Enzo", "Momo",
  "Valentina", "Riku", "Camila", "Taehyung_fan", "Aiko", "Pedro", "Lia", "Jin_love", "Clara", "Kenji"
];
var infiniteFanTags = ["_tv", "♡", "_br", "99", "_official", "✨", "_kr", "xoxo", "_fan", "🌙", ""];
var infiniteFanColors = ["#f472b6", "#a855f7", "#38bdf8", "#fbbf24", "#34d399", "#fb7185", "#c084fc", "#f97316", "#06b6d4"];

function generateInfiniteFan() {
  var name = infiniteFanFirstNames[Math.floor(Math.random() * infiniteFanFirstNames.length)] +
             infiniteFanTags[Math.floor(Math.random() * infiniteFanTags.length)];
  var color = infiniteFanColors[Math.floor(Math.random() * infiniteFanColors.length)];
  return { name: name, color: color };
}

var spontaneousFanChatter = [
  { orig: "GENTE CORRE AQUI ELE(A) TÁ ONLINE!! 🚨😭", pt: "GENTE CORRE AQUI ELE(A) TÁ ONLINE!! 🚨😭" },
  { orig: "Alguém tira print disso pelo amor de Deus 📸💜", pt: "Alguém tira print disso pelo amor de Deus 📸💜" },
  { orig: "Eu tava estudando e larguei tudo só pra vir ler suas mensagens kkkk", pt: "Eu tava estudando e larguei tudo só pra vir ler suas mensagens kkkk" },
  { orig: "진짜 너무 보고 싶었어요!! ❤️🥺", pt: "Eu estava com muita saudade mesmo!! ❤️🥺" },
  { orig: "Não sai do chat ainda por favor fica mais um pouquinho!! 😭", pt: "Não sai do chat ainda por favor fica mais um pouquinho!! 😭" },
  { orig: "Você sempre deixa meu dia 1000x mais feliz ♡", pt: "Você sempre deixa meu dia 1000x mais feliz ♡" },
  { orig: "Tô surtando aqui no quarto kkkkkkk ✨", pt: "Tô surtando aqui no quarto kkkkkkk ✨" },
  { orig: "Aaaaah eu consegui pegar o chat ao vivo pela primeira vez!! 🎉", pt: "Aaaaah eu consegui pegar o chat ao vivo pela primeira vez!! 🎉" },
  { orig: "Beberam água hoje fandom? Vamos cuidar da saúde igual nosso fav pediu! 💧", pt: "Beberam água hoje fandom? Vamos cuidar da saúde igual nosso fav pediu! 💧" },
  { orig: "I'm crying right now, love you so much!! 💕", pt: "Estou chorando agora, te amo muito!! 💕" }
];

function getContextFanReplies(userMsg) {
  var q = userMsg.toLowerCase();
  if (q.includes("comi") || q.includes("comer") || q.includes("comida") || q.includes("jantar") || q.includes("almo") || q.includes("fome") || q.includes("japonesa") || q.includes("pizza") || q.includes("doce")) {
    return [
      "Comida japonesa é perfeição demais!! Qual peça de sushi você mais gosta? 🍣😍",
      "Eu acabei de comer lámen aqui! Que bom que você se alimentou bem 🍜❤️",
      "Deu até fome agora lendo isso kkkkk vou pedir comida também!",
      "Você tem o melhor gosto pra comida, não tem jeito 😋✨"
    ];
  }
  if (q.includes("como") || q.includes("tudo bem") || q.includes("estao") || q.includes("estão")) {
    return [
      "Agora que você apareceu aqui tô 1000% melhor!! 😭❤️",
      "Eu tava morrendo de saudade, hoje meu dia tava tão cansativo!",
      "Estamos todos bem aqui esperando você! E você, descansou hoje? 💜"
    ];
  }
  if (q.includes("oi") || q.includes("ola") || q.includes("olá") || q.includes("bom dia") || q.includes("boa noite")) {
    return [
      "OIIII!! Não acredito que você tá online agora!! 😱💜",
      "Oi meu amor!! Finalmente você entrou no Chatroom ♡",
      "Aaaaa oi!! Eu tava atualizando a página agora mesmo!!"
    ];
  }
  if (q.includes("musica") || q.includes("música") || q.includes("estudio") || q.includes("estúdio") || q.includes("album") || q.includes("show") || q.includes("novidade")) {
    return [
      "Não paro de ouvir suas músicas no repeat o dia inteiro!! 🎧🔥",
      "Por favor dá um spoiler do próximo lançamento pra gente!! 👀",
      "Já sei que vem hit do ano por aí!! 🚨🎶"
    ];
  }
  if (q.includes("amo") || q.includes("love") || q.includes("lindo") || q.includes("linda") || q.includes("saudade")) {
    return [
      "NÓS TE AMAMOS MUITO MAIS!! ❤️❤️❤️",
      "Para assim eu vou chorar de emoção aqui!! 😭💕",
      "A saudade tava apertando muito por aqui também 🥺💜"
    ];
  }
  return [
    "Simmm!! Concordo demais com você! ✨💜",
    "Olha o jeito que fala com a gente, impossível não amar 😭♡",
    "Lê a minha mensagem também por favor!! 🥺❤️"
  ];
}


var fanOpeners = [

  "GENTE CORRE AQUI", "Não acredito nisso", "Alguém me segura", "Socorro", "Eu tava estudando e parei tudo porque",
  "Aaaaah", "Meu coração quase parou", "Tô surtando aqui no quarto", "Gente do céu", "Pelo amor de Deus",
  "Olha isso", "Chorei de emoção", "Não tô sabendo lidar", "Fandom acorda!!", "Primeira vez pegando ao vivo e",
  "Tô tremendo", "Salvei meu dia agora", "Impossível não amar", "Alguém tira print disso", "Que momento histórico",
  "Sério mesmo", "Eu sabia!!", "Respira fandom", "Meu Deus", "Tô sem palavras"
];

var fanMiddles = [
  "você apareceu online bem na hora que eu tava pensando em você",
  "o jeito que você fala com a gente é perfeito demais",
  "sua voz e sua energia deixam qualquer dia ruim muito melhor",
  "tô ouvindo suas músicas no repeat desde cedo",
  "já bebi água hoje só porque você sempre lembra a gente",
  "precisamos de um show ao vivo aqui o mais rápido possível",
  "esse chatroom é o melhor lugar do mundo inteiro",
  "você merece todo o sucesso e carinho desse universo",
  "não sai da sala ainda por favor, fica mais um pouquinho",
  "eu tava morrendo de saudade de conversar assim com você",
  "todo mundo aqui no grupo tá surtando com suas mensagens",
  "você sempre sabe exatamente o que dizer pra deixar a gente feliz",
  "já quero spoiler do próximo projeto ou lançamento",
  "tô sorrindo igual bobo(a) olhando pra tela do celular",
  "melhor notificação que eu poderia receber hoje",
  "a gente vai te apoiar em absolutamente tudo sempre",
  "ninguém no mundo tem o carisma que você tem",
  "já estou contando os segundos pra próxima atualização",
  "esse momento vai ficar guardado na memória pra sempre",
  "você é literalmente a nossa pessoa favorita"
];

var fanEndings = [
  "😭💜", "✨🔥", "🥺❤️", "kkkkkk 💕", "🚨📸", "♡", "!! 😍", "🎶✨", "😭💖", "💫",
  "por favor!! 🥺", "te amo muito!! ❤️", "sério!! 😭", "demais!! 💜", "sempre!! ✨"
];

var globalFanLines = [
  { orig: "진짜 너무 보고 싶었어요!! ❤️🥺", pt: "Eu estava com muita saudade mesmo!! ❤️🥺" },
  { orig: "오늘도 화이팅! 항상 응원할게요 ✨", pt: "Força hoje também! Sempre vou torcer por você ✨" },
  { orig: "밥 꼭 챙겨 먹어요! 건강이 최고예요 🍱", pt: "Não deixe de comer! Sua saúde é o mais importante 🍱" },
  { orig: "사랑해요!! 영원히 함께하자 💜", pt: "Eu te amo!! Vamos ficar juntos para sempre 💜" },
  { orig: "I'm crying right now, love you so much!! 💕", pt: "Estou chorando agora, te amo muito!! 💕" },
  { orig: "You literally saved my whole week 😭✨", pt: "Você literalmente salvou a minha semana inteira 😭✨" },
  { orig: "Drop a hint about the next song please!! 👀🎵", pt: "Dá uma dica sobre a próxima música por favor!! 👀🎵" },
  { orig: "¡Te amamos muchísimo! Ven a vernos pronto ❤️🌎", pt: "Te amamos muitíssimo! Venha nos ver logo ❤️🌎" },
  { orig: "大好きです！いつもありがとう 🌸💖", pt: "Eu te amo muito! Obrigado(a) por tudo sempre 🌸💖" },
  { orig: "คิดถึงมากๆ เลยนะ ดูแลตัวเองด้วย 🥺💕", pt: "Estou com muita saudade, cuide-se bem 🥺💕" }
];

var usedFanCombos = {};

function generateUniqueFanLine() {
  // 25% de chance de vir um fã internacional com botão de traduzir
  if (Math.random() < 0.25) {
    return globalFanLines[Math.floor(Math.random() * globalFanLines.length)];
  }
  // 75% de chance de gerar uma combinação única entre 7.500+ frases em português
  for (var attempt = 0; attempt < 15; attempt++) {
    var a = fanOpeners[Math.floor(Math.random() * fanOpeners.length)];
    var b = fanMiddles[Math.floor(Math.random() * fanMiddles.length)];
    var c = fanEndings[Math.floor(Math.random() * fanEndings.length)];
    var full = a + ", " + b + " " + c;
    if (!usedFanCombos[full]) {
      usedFanCombos[full] = true;
      return { orig: full, pt: full };
    }
  }
  var fallback = fanOpeners[0] + " " + fanMiddles[0] + " ✨";
  return { orig: fallback, pt: fallback };
}

function getContextFanReplies(userMsg) {
  var q = userMsg.toLowerCase();
  if (q.includes("comi") || q.includes("comer") || q.includes("comida") || q.includes("jantar") || q.includes("almo") || q.includes("fome") || q.includes("japonesa") || q.includes("pizza") || q.includes("doce") || q.includes("cafe") || q.includes("café")) {
    return [
      "Comida boa demais!! Qual prato você mais gosta de pedir? 🍣😍",
      "Eu acabei de comer aqui também! Que bom que você se alimentou bem 🍜❤️",
      "Deu até fome agora lendo isso kkkkk vou pedir algo gostoso também!",
      "Você tem o melhor gosto pra comida, não tem jeito 😋✨"
    ];
  }
  if (q.includes("como") || q.includes("tudo bem") || q.includes("estao") || q.includes("estão")) {
    return [
      "Agora que você apareceu aqui tô 1000% melhor!! 😭❤️",
      "Eu tava morrendo de saudade, hoje meu dia tava tão cansativo!",
      "Estamos todos bem aqui esperando você! E você, descansou hoje? 💜"
    ];
  }
  if (q.includes("oi") || q.includes("ola") || q.includes("olá") || q.includes("bom dia") || q.includes("boa noite") || q.includes("boa tarde")) {
    return [
      "OIIII!! Não acredito que você tá online agora!! 😱💜",
      "Oi meu amor!! Finalmente você entrou no Chatroom ♡",
      "Aaaaa oi!! Eu tava atualizando a página agora mesmo!!"
    ];
  }
  if (q.includes("musica") || q.includes("música") || q.includes("estudio") || q.includes("estúdio") || q.includes("album") || q.includes("show") || q.includes("novidade") || q.includes("gravando")) {
    return [
      "Não paro de ouvir suas músicas no repeat o dia inteiro!! 🎧🔥",
      "Por favor dá um spoiler do próximo lançamento pra gente!! 👀",
      "Já sei que vem hit do ano por aí!! 🚨🎶"
    ];
  }
  if (q.includes("amo") || q.includes("love") || q.includes("lindo") || q.includes("linda") || q.includes("saudade")) {
    return [
      "NÓS TE AMAMOS MUITO MAIS!! ❤️❤️❤️",
      "Para assim eu vou chorar de emoção aqui!! 😭💕",
      "A saudade tava apertando muito por aqui também 🥺💜"
    ];
  }
  return [
    "Simmm!! Concordo demais com você! ✨💜",
    "Olha o jeito que fala com a gente, impossível não amar 😭♡",
    "Lê a minha mensagem também por favor!! 🥺❤️"
  ];
}

sendBubbleText = function(txt, love, fixedReply) {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var sp = s.specialChat;
  sp.messages.push({ sender: "sent", text: txt });
  renderSpecialChat();

  var contextPool = getContextFanReplies(txt).slice();
  contextPool.sort(function() { return 0.5 - Math.random(); });

  // Mistura 2 respostas diretas ao seu assunto + 5 mensagens únicas geradas na hora (7 fãs por rodada!)
  var wave = [
    { orig: contextPool[0], pt: contextPool[0] },
    generateUniqueFanLine(),
    { orig: contextPool[1 % contextPool.length], pt: contextPool[1 % contextPool.length] },
    generateUniqueFanLine(),
    generateUniqueFanLine(),
    generateUniqueFanLine(),
    generateUniqueFanLine()
  ];

  wave.forEach(function(item, idx) {
    setTimeout(function() {
      var fan = generateInfiniteFan();
      sp.messages.push({
        sender: "fan",
        user: fan.name,
        text: item.orig,
        pt: item.pt,
        time: "Agora",
        color: fan.color
      });
      renderSpecialChat();
    }, 350 + (idx * 550));
  });
};


// Sobrescreve o botão enviar (➤) e o Enter do StarBubble para os fãs responderem com seus nomes
sendBubbleMessage = function() {
  var inp = document.getElementById('bubble-input');
  var txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';
  sendBubbleText(txt);
};

// Atualiza as pílulas de resposta rápida para falas de ídolo com os fãs (sem frases românticas fora de contexto)
var origRenderSpecial = renderSpecialChat;
renderSpecialChat = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (s && s.specialChat) {
    s.specialChat.options = [
      { text: "Oi amores! Como vocês estão hoje? ♡", love: 5, reply: "" },
      { text: "Tô no estúdio preparando novidade pra vocês 🎵✨", love: 5, reply: "" },
      { text: "Já comeram hoje? Não fiquem sem comer! 🍱💜", love: 5, reply: "" },
      { text: "Obrigado por sempre me apoiarem, amo vocês! 🥺❤️", love: 5, reply: "" }
    ];
  }
  origRenderSpecial();

  // Esconde o botão "Traduzir" apenas nas mensagens que já estão em português
  document.querySelectorAll('#bubble-messages .btn-translate-fan, #bubble-messages button[data-pt]').forEach(function(btn) {
    var span = btn.parentElement.querySelector('.fan-msg-text');
    if (span && span.textContent === btn.getAttribute('data-pt')) {
      btn.style.display = 'none';
    }
  });
};
var xCurrentTab = 'home';

function openXComposeModal() {
  document.getElementById('x-compose-modal').classList.remove('hidden');
  setTimeout(function() { document.getElementById('new-tweet-text').focus(); }, 100);
}

function switchXTab(tab) {
  xCurrentTab = tab;
  document.getElementById('x-timeline-view').classList.toggle('hidden', tab !== 'home');
  document.getElementById('x-notif-view').classList.toggle('hidden', tab !== 'notif');
  document.getElementById('x-dm-view').classList.toggle('hidden', tab !== 'dm');

  document.getElementById('x-sub-tabs').classList.toggle('hidden', tab !== 'home');
  document.getElementById('x-notif-tabs').classList.toggle('hidden', tab !== 'notif');
  document.getElementById('x-compose-fab').classList.toggle('hidden', tab === 'dm');

  var titleEl = document.getElementById('x-header-title');
  if (tab === 'notif') {
    titleEl.textContent = 'Notifications';
    document.getElementById('x-notif-badge').style.display = 'none';
  } else if (tab === 'dm') {
    titleEl.textContent = 'Mensagens';
  } else {
    titleEl.textContent = '𝕏';
  }
}

function switchXSub(sub, btn) {
  document.querySelectorAll('#x-sub-tabs button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  renderXTrends();
}

function switchXNotifSub(sub, btn) {
  document.querySelectorAll('#x-notif-tabs button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  renderXTrends();
}

function submitNewXPulse() {
  var inp = document.getElementById('new-tweet-text');
  var txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';
  document.getElementById('x-compose-modal').classList.add('hidden');

  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var myName = (s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você";
  var myHandle = "@" + myName.toLowerCase().replace(/[^a-z0-9]/g, '');

  s.tweets.unshift({
    author: myName,
    handle: myHandle,
    avatar: s.cover,
    text: txt,
    time: "Agora",
    comments: 24,
    retweets: 671,
    likes: 9400,
    views: "151,1 mil",
    liked: false,
    retweeted: false,
    replies: []
  });

  // Gera várias menções e respostas automáticas na aba @ Mentions (igual imagem 3!)
  if (!s.xMentions) s.xMentions = [];
  var reactors = [
    { user: "Lari", msg: "interessante que a primeira coisa pública seja \"" + txt + "\" em português coloquial. não é nada demais, só acho que dava pra ter sido mais cuidadoso com o momento 👀", color: "#8b5cf6" },
    { user: "marina_sm", msg: "eu tô rindo que essa é a primeira coisa que posta depois de viralizar. sem textão, sem propaganda, só \"" + txt + "\". amo 😂💜", color: "#ec4899" },
    { user: "noctis_files", msg: "apareceu no feed 😭 vou perguntar de novo: O QUE TÁ ROLANDO NOS BASTIDORES??", color: "#0284c7" },
    { user: "lua_so_da_gia", msg: "curiosíssima pra saber se agora que virou o nome do momento ainda vai ter tempo pra responder fã que era fã antes 🥺", color: "#f59e0b" },
    { user: "fan_da_bota_branca", msg: "RESPONDE A MINHA NOTIFICAÇÃO EU IMPLORO 😭❤️", color: "#10b981" }
  ];
  reactors.forEach(function(r) {
    s.xMentions.unshift({ user: r.user, text: r.msg, time: "Agora", color: r.color });
  });

  var badge = document.getElementById('x-notif-badge');
  if (badge) { badge.style.display = 'inline-block'; badge.textContent = s.xMentions.length; }
  renderXTrends();
}

renderXTrends = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var partner = s.chats.main.name;
  var myAvatar = document.getElementById('x-my-avatar');
  if (myAvatar) myAvatar.src = s.cover;

  // Popula feed inicial estilo fofoca/bastidores (igual imagem 2)
  if (!s.xSeeded) {
    s.xSeeded = true;
    s.tweets = [
      {
        author: "noctis_files", handle: "@noctis_files", avatar: getAIImage("night", 11),
        text: "gente o post do Mike da equipe de palco... \"encontraram " + partner + " andando com um bilhete secreto na mão\"?? alguém investiga por favor 🚨",
        time: "7 h", comments: 4, retweets: 209, likes: 2927, views: "47,2 mil", liked: false, retweeted: false
      },
      {
        author: "Mike | equipe de palco", handle: "@mike_stagecrew", avatar: getAIImage("stage", 12),
        text: "coisa fofa ontem no backstage: " + partner + " estava andando de um lado pro outro esperando encontrar alguém especial. tava bem determinado(a), não esperava 😂",
        time: "7 h", comments: 12, retweets: 186, likes: 2599, views: "41,7 mil", liked: false, retweeted: false
      },
      {
        author: "AfterHours Fofoca", handle: "@afterhours_tea", avatar: getAIImage("gossip", 13),
        text: "👀 dizem que marcaram uma reunião de última hora hoje cedo, e um nome na lista é muito interessante. hmm...",
        time: "8 h", comments: 230, retweets: 64, likes: 890, views: "28,4 mil", liked: false, retweeted: false
      },
      {
        author: "Diário VIP", handle: "@diariovip_now", avatar: getAIImage("news", 14),
        text: "📰 Urgente hoje: rumores ligando " + partner + " a um romance secreto ganham força e vídeo já passa de 800 mil views em uma noite!",
        time: "10 h", comments: 45, retweets: 107, likes: 1500, views: "24,1 mil", liked: false, retweeted: false
      }
    ];
    s.xMentions = [
      { user: "need_the_link", text: "cade o link dessa gravação ao vivo, alguém me poupa 20 minutos de pesquisa 👀", time: "7 h", color: "#3b82f6" },
      { user: "noctis_files", text: "apareceu no feed 😭 vou perguntar de novo: o que tá acontecendo entre vocês??", time: "7 h", color: "#0f172a" }
    ];
  }

  var feed = document.getElementById('xtrends-feed');
  feed.innerHTML = '';
  s.tweets.forEach(function(t, i) {
    var div = document.createElement('div');
    div.style.cssText = "display:flex; gap:10px; padding:12px 14px; border-bottom:1px solid #eff3f4; background:#ffffff;";
    div.innerHTML =
      '<img src="' + (t.avatar || s.cover) + '" style="width:38px; height:38px; border-radius:50%; object-fit:cover; flex-shrink:0;" />' +
      '<div style="flex:1; min-width:0;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<div style="font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><strong style="color:#0f172a;">' + t.author + '</strong> <span style="color:#536471;">' + t.handle + ' · ' + (t.time || '7 h') + '</span></div>' +
          '<span style="color:#536471; font-size:12px;">•••</span>' +
        '</div>' +
        '<p style="font-size:13.5px; color:#0f172a; line-height:1.38; margin:3px 0 8px;">' + t.text + '</p>' +
        '<div style="display:flex; justify-content:space-between; color:#536471; font-size:12px; max-width:92%;">' +
          '<span onclick="replyTweet(' + i + ')" style="cursor:pointer;">💬 ' + t.comments + '</span>' +
          '<span onclick="toggleRetweet(' + i + ')" style="cursor:pointer; color:' + (t.retweeted ? '#00ba7c' : '#536471') + ';">🔁 ' + t.retweets + '</span>' +
          '<span onclick="toggleLikeTweet(' + i + ')" style="cursor:pointer; color:' + (t.liked ? '#f91880' : '#536471') + ';">' + (t.liked ? '❤️' : '♡') + ' ' + t.likes + '</span>' +
          '<span>📊 ' + (t.views || '41,7 mil') + '</span>' +
        '</div>' +
      '</div>';
    feed.appendChild(div);
  });

  // Renderiza a aba Notifications / @ Mentions (igual imagem 3)
  var mFeed = document.getElementById('x-mentions-feed');
  if (mFeed) {
    mFeed.innerHTML = '';
    (s.xMentions || []).forEach(function(m) {
      var mDiv = document.createElement('div');
      mDiv.style.cssText = "display:flex; gap:10px; padding:12px 14px; border-bottom:1px solid #eff3f4; background:#ffffff;";
      mDiv.innerHTML =
        '<div style="width:36px; height:36px; border-radius:50%; background:' + (m.color || '#8b5cf6') + '; color:#fff; font-weight:bold; display:flex; align-items:center; justify-content:center; flex-shrink:0;">' + m.user.charAt(0).toUpperCase() + '</div>' +
        '<div style="flex:1;">' +
          '<div style="display:flex; justify-content:space-between;"><strong style="font-size:13px; color:#0f172a;">' + m.user + '</strong><span style="font-size:11px; color:#536471;">' + m.time + '</span></div>' +
          '<div style="font-size:11px; color:#536471; margin-bottom:3px;">replied to you</div>' +
          '<p style="font-size:13px; color:#0f172a; line-height:1.35; margin:0;">' + m.text + '</p>' +
        '</div>';
      mFeed.appendChild(mDiv);
    });
  }
};
var xFamousUsers = [
  { name: "KAI • VANTA", handle: "@kai_vanta_official", verified: true, bio: "Main Dancer & Vocalist @ VANTA 🖤✨ | New album out now", followers: "4,8 mi", following: "18", color: "#111827", isCeleb: true, post: "ensaiando até tarde hoje... quem aí tá acordado? 👀🔥" },
  { name: "Minji (LUMINA)", handle: "@minji_lumina", verified: true, bio: "Líder do LUMINA 🌸 | Música, moda e bastidores", followers: "6,2 mi", following: "24", color: "#ec4899", isCeleb: true, post: "amei encontrar tanta gente talentosa no festival ontem!! 💖✨" },
  { name: "Dante Moretti", handle: "@dante_m_vip", verified: true, bio: "Empresário • Milão / NY 🥂", followers: "980 mil", following: "45", color: "#b45309", isCeleb: true, post: "alguns segredos não duram muito tempo em festas privadas..." },
  { name: "Ravena", handle: "@ravena_music", verified: true, bio: "Cantora & Compositora 🌙🔮", followers: "3,1 mi", following: "12", color: "#6d28d9", isCeleb: true, post: "escrevendo uma música sobre encontros inesperados 🎶" }
];

var activeXProfile = null;
var followedXHandles = {};
var activeDMPartner = "";

function openXUserProfile(name, handle, color, isCeleb, bioText, followersText) {
  activeXProfile = {
    name: name,
    handle: handle,
    color: color || "#1d9bf0",
    isCeleb: !!isCeleb,
    bio: bioText || (isCeleb ? "Perfil oficial verificado ✨" : "Fã-clube oficial & atualizações 24h 💜"),
    followers: followersText || (isCeleb ? "2,4 mi" : "18,5 mil")
  };

  document.getElementById('xp-top-name').textContent = name;
  document.getElementById('xp-name').textContent = name;
  document.getElementById('xp-handle').textContent = handle;
  document.getElementById('xp-bio').textContent = activeXProfile.bio;
  document.getElementById('xp-followers-count').textContent = activeXProfile.followers;
  document.getElementById('xp-verified').style.display = activeXProfile.isCeleb ? 'inline' : 'none';
  document.getElementById('xp-avatar-box').innerHTML = '<div style="width:64px; height:64px; border-radius:50%; border:3px solid #fff; background:' + activeXProfile.color + '; color:#fff; font-size:24px; font-weight:bold; display:flex; align-items:center; justify-content:center;">' + name.charAt(0).toUpperCase() + '</div>';

  updateFollowBtnUI();

  var pList = document.getElementById('xp-posts-list');
  pList.innerHTML = '<div style="padding:12px 16px; border-bottom:1px solid #eff3f4;"><strong style="font-size:13px;">' + name + '</strong> <span style="color:#536471; font-size:12px;">' + handle + ' · 2 h</span><p style="font-size:13.5px; margin:6px 0 0;">' + (activeXProfile.isCeleb ? "Obrigado pelo carinho de sempre, nos vemos em breve no palco! ✨" : "Acompanhando absolutamente tudo o que tá acontecendo hoje!! 😭🔥") + '</p></div>';

  document.getElementById('x-profile-view').classList.remove('hidden');
}

function updateFollowBtnUI() {
  if (!activeXProfile) return;
  var btn = document.getElementById('xp-follow-btn');
  var isFollowing = !!followedXHandles[activeXProfile.handle];
  if (isFollowing) {
    btn.textContent = "Seguindo";
    btn.style.background = "#ffffff";
    btn.style.color = "#0f172a";
    btn.style.border = "1px solid #cfd9de";
  } else {
    btn.textContent = "Seguir";
    btn.style.background = "#0f172a";
    btn.style.color = "#ffffff";
    btn.style.border = "none";
  }
}
function toggleFollowXUser() {
  if (!activeXProfile) return;
  var h = activeXProfile.handle;
  var nowFollowing = !followedXHandles[h];
  followedXHandles[h] = nowFollowing;
  updateFollowBtnUI();

  if (nowFollowing) {
    var s = stories.find(function(x) { return x.id === currentStoryId; });
    if (!s.xMentions) s.xMentions = [];

    if (activeXProfile.isCeleb) {
      // Fãs surtam se você seguir um famoso!
      s.xMentions.unshift({ user: "fofoca_pop_br", text: "🚨 URGENTE: ACABOU DE SEGUIR " + activeXProfile.name + " (" + h + ") NO 𝕏!! Será que vem colaboração ou romance por aí?! 👀🔥", time: "Agora", color: "#dc2626" });
      s.xMentions.unshift({ user: "sunnie_since_debut", text: "GENTE OLHA QUEM ACABOU DE SER SEGUIDO: " + activeXProfile.name + "!! EU TÔ SURTANDO AQUI 😱💜", time: "Agora", color: "#ec4899" });
    } else {
      // O fã surta de felicidade se você seguir ele!
      s.xMentions.unshift({ user: activeXProfile.name, text: "ME SEGUIU DE VOLTA!! EU NÃO TÔ RESPIRANDO, MELHOR DIA DA MINHA VIDA 😭❤️👑", time: "Agora", color: activeXProfile.color });
    }

    var badge = document.getElementById('x-notif-badge');
    if (badge) { badge.style.display = 'inline-block'; badge.textContent = s.xMentions.length; }
  }
}

function openDMFromXProfile() {
  if (!activeXProfile) return;
  activeDMPartner = activeXProfile.name;
  document.getElementById('x-profile-view').classList.add('hidden');
  document.getElementById('x-thread-view').classList.add('hidden');
  switchXTab('dm');
  document.getElementById('x-header-title').textContent = "DM • " + activeDMPartner;
  var dmBox = document.getElementById('x-dm-messages');
  dmBox.innerHTML = '<div class="msg received">Olá! Vi que você entrou no meu perfil agora... quer conversar? ✨</div>';
}

var origSendXDM = sendXDM;
sendXDM = function() {
  var inp = document.getElementById('x-dm-input');
  var txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';
  var box = document.getElementById('x-dm-messages');
  box.innerHTML += '<div class="msg sent">' + txt + '</div>';
  setTimeout(function() {
    var who = activeDMPartner || "Contato Privado";
    box.innerHTML += '<div class="msg received"><strong>' + who + ':</strong> Amei sua mensagem! Vamos manter essa conversa só entre nós... 👀❤️</div>';
    box.scrollTop = box.scrollHeight;
  }, 600);
};

// Adiciona famosos no feed e torna todos os nomes/fotos clicáveis para abrir o perfil
var origRenderX3 = renderXTrends;
renderXTrends = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (s && !s.celebsAdded) {
    s.celebsAdded = true;
    xFamousUsers.forEach(function(c, idx) {
      s.tweets.splice(idx * 2 + 1, 0, {
        author: c.name,
        handle: c.handle,
        color: c.color,
        isCeleb: true,
        bio: c.bio,
        followers: c.followers,
        text: c.post,
        time: (idx + 1) + " h",
        comments: 140 + idx * 30,
        retweets: 820 + idx * 110,
        likes: 12400 + idx * 900,
        views: "320,5 mil",
        liked: false,
        retweeted: false
      });
    });
  }
  origRenderX3();

  // Torna o avatar e o nome de cada tweet clicável para abrir o perfil da pessoa
  var cards = document.getElementById('xtrends-feed').children;
  for (var i = 1; i < cards.length; i++) {
    (function(tIdx, cardEl) {
      var t = s.tweets[tIdx];
      if (!t) return;
      var avatarEl = cardEl.firstElementChild;
      var nameEl = cardEl.querySelector('strong');
      if (avatarEl) {
        avatarEl.onclick = function(e) {
          e.stopPropagation();
          openXUserProfile(t.author, t.handle, t.color, t.isCeleb, t.bio, t.followers);
        };
      }
      if (nameEl) {
        nameEl.onclick = function(e) {
          e.stopPropagation();
          openXUserProfile(t.author, t.handle, t.color, t.isCeleb, t.bio, t.followers);
        };
      }
    })(i - 1, cards[i]);
  }
};
var origRenderXFinal = renderXTrends;
renderXTrends = function() {
  origRenderXFinal();
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;

  var feed = document.getElementById('xtrends-feed');
  if (!feed) return;
  var cards = feed.children;

  // Pula o primeiro item (botão "Mostrar mais posts") e ativa o clique nos posts
  for (var i = 1; i < cards.length; i++) {
    (function(tweetIdx, cardEl) {
      if (!s.tweets[tweetIdx]) return;
      cardEl.style.cursor = 'pointer';
      cardEl.onclick = function() {
        openXThread(tweetIdx);
      };
    })(i - 1, cards[i]);
  }
};
var activeXTweetIndex = 0;

function openXThread(idx) {
  activeXTweetIndex = idx;
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var t = s && s.tweets[idx];
  if (!t) return;

  if (!t.replies || t.replies.length === 0) {
    t.replies = [
      { user: "Arquivo Fandom", handle: "@fandom_archive", color: "#8b5cf6", text: "OLHA ISSO RESPONDENDO KKKKK a gente aqui surtando e você pergunta como a GENTE tá 😭😂", time: "8 h", likes: 120, retweets: 14, views: "216", liked: false, retweeted: false },
      { user: "sunnie_since_debut", handle: "@sunnie_since_debut", color: "#ec4899", text: "a gente tá bem agora!!! você não faz ideia do que é ver o mundo descobrir o que a gente já sabia 💜", time: "8 h", likes: 165, retweets: 19, views: "377", liked: false, retweeted: false },
      { user: "newdebut_lily", handle: "@newdebut_lily", color: "#f59e0b", text: "cheguei ontem pelo vídeo viral e agora tô aqui acompanhando cada segundo. normal.", time: "8 h", likes: 210, retweets: 24, views: "273", liked: false, retweeted: false },
      { user: "la_local_kim", handle: "@la_local_kim", color: "#3b82f6", text: "bem melhor agora 😭 e você?? comeu? dormiu? cuida de você!!", time: "8 h", likes: 255, retweets: 29, views: "381", liked: false, retweeted: false }
    ];
  }

  var view = document.getElementById('x-thread-view');
  if (view) view.classList.remove('hidden');
  renderXThread();
}

function closeXThread() {
  var view = document.getElementById('x-thread-view');
  if (view) view.classList.add('hidden');
  renderXTrends();
}

function toggleReplyLike(rIdx) {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var r = s.tweets[activeXTweetIndex].replies[rIdx];
  r.liked = !r.liked;
  r.likes = (r.likes || 0) + (r.liked ? 1 : -1);
  renderXThread();
}

function toggleReplyRetweet(rIdx) {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var r = s.tweets[activeXTweetIndex].replies[rIdx];
  r.retweeted = !r.retweeted;
  r.retweets = (r.retweets || 0) + (r.retweeted ? 1 : -1);
  renderXThread();
}

function replyToSpecificComment(userHandle) {
  var inp = document.getElementById('x-thread-reply-input');
  if (inp) {
    inp.value = userHandle + " ";
    inp.focus();
  }
}

function sendXThreadReply() {
  var inp = document.getElementById('x-thread-reply-input');
  var txt = inp ? inp.value.trim() : '';
  if (!txt) return;
  inp.value = '';

  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var t = s.tweets[activeXTweetIndex];
  var myName = (s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você";
  var myHandle = "@" + myName.toLowerCase().replace(/[^a-z0-9]/g, '');

  t.replies.unshift({ user: myName, handle: myHandle, avatar: s.cover, text: txt, time: "Agora", likes: 48, retweets: 9, views: "1,2 mil", liked: false, retweeted: false });
  t.comments = (t.comments || 0) + 1;

  setTimeout(function() {
    t.replies.unshift({ user: "fan_surtando", handle: "@fan_surtando", color: "#ec4899", text: "SOCORRO ME RESPONDEU DE VERDADE!! EU VOU IMPRIMIR ESSE PRINT 😭❤️", time: "Agora", likes: 312, retweets: 44, views: "4,8 mil", liked: false, retweeted: false });
    renderXThread();
  }, 600);

  renderXThread();
}

function renderXThread() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var t = s.tweets[activeXTweetIndex];
  var box = document.getElementById('x-thread-scroll');
  if (!t || !box) return;

  var avatarHtml = t.avatar
    ? '<img src="' + t.avatar + '" style="width:40px; height:40px; border-radius:50%; object-fit:cover;" />'
    : '<div style="width:40px; height:40px; border-radius:50%; background:' + (t.color || '#1d9bf0') + '; color:#fff; font-weight:bold; display:flex; align-items:center; justify-content:center;">' + t.author.charAt(0) + '</div>';

  var html =
    '<div style="padding:14px 16px; border-bottom:1px solid #eff3f4;">' +
      '<div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">' +
        avatarHtml +
        '<div><strong style="font-size:14px; display:block; color:#0f172a;">' + t.author + '</strong><span style="font-size:12px; color:#536471;">' + t.handle + '</span></div>' +
      '</div>' +
      '<p style="font-size:15.5px; line-height:1.45; color:#0f172a; margin:0 0 12px;">' + t.text + '</p>' +
      '<div style="font-size:12px; color:#536471; padding-bottom:10px; border-bottom:1px solid #eff3f4;">23:32 · 01/01/27 · <strong style="color:#0f172a;">' + (t.views || '151,1 mil') + '</strong> Views</div>' +
      '<div style="display:flex; justify-content:space-around; padding-top:10px; color:#536471; font-size:13px;">' +
        '<span onclick="document.getElementById(\'x-thread-reply-input\').focus()" style="cursor:pointer;">💬 ' + t.comments + '</span>' +
        '<span onclick="toggleRetweet(' + activeXTweetIndex + '); renderXThread();" style="cursor:pointer; color:' + (t.retweeted ? '#00ba7c' : '#536471') + ';">🔁 ' + t.retweets + '</span>' +
        '<span onclick="toggleLikeTweet(' + activeXTweetIndex + '); renderXThread();" style="cursor:pointer; color:' + (t.liked ? '#f91880' : '#536471') + ';">' + (t.liked ? '❤️' : '♡') + ' ' + t.likes + '</span>' +
        '<span>🔖 553</span>' +
      '</div>' +
    '</div>';

  (t.replies || []).forEach(function(r, rIdx) {
    var rAvatar = r.avatar
      ? '<img src="' + r.avatar + '" style="width:36px; height:36px; border-radius:50%; object-fit:cover; flex-shrink:0;" />'
      : '<div style="width:36px; height:36px; border-radius:50%; background:' + (r.color || '#8b5cf6') + '; color:#fff; font-weight:bold; display:flex; align-items:center; justify-content:center; flex-shrink:0;">' + r.user.charAt(0).toUpperCase() + '</div>';

    html +=
      '<div style="display:flex; gap:10px; padding:12px 16px; border-bottom:1px solid #eff3f4;">' +
        rAvatar +
        '<div style="flex:1; min-width:0;">' +
          '<div style="font-size:13px;"><strong style="color:#0f172a;">' + r.user + '</strong> <span style="color:#536471;">' + (r.handle || '') + ' · ' + (r.time || '8 h') + '</span></div>' +
          '<p style="font-size:13.5px; color:#0f172a; line-height:1.38; margin:3px 0 8px;">' + r.text + '</p>' +
          '<div style="display:flex; justify-content:space-between; color:#536471; font-size:12px; max-width:90%;">' +
            '<span onclick="replyToSpecificComment(\'' + (r.handle || '@' + r.user) + '\')" style="cursor:pointer;">💬</span>' +
            '<span onclick="toggleReplyRetweet(' + rIdx + ')" style="cursor:pointer; color:' + (r.retweeted ? '#00ba7c' : '#536471') + ';">🔁 ' + (r.retweets || '') + '</span>' +
            '<span onclick="toggleReplyLike(' + rIdx + ')" style="cursor:pointer; color:' + (r.liked ? '#f91880' : '#536471') + ';">' + (r.liked ? '❤️' : '♡') + ' ' + (r.likes || '') + '</span>' +
            '<span>📊 ' + (r.views || '216') + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  });

  box.innerHTML = html;
}

var origRenderXOpenFix = renderXTrends;
renderXTrends = function() {
  origRenderXOpenFix();
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var feed = document.getElementById('xtrends-feed');
  if (!s || !feed) return;
  Array.from(feed.children).forEach(function(cardEl, idx) {
    if (idx === 0) return;
    var tIdx = idx - 1;
    if (s.tweets[tIdx]) {
      cardEl.onclick = function() { openXThread(tIdx); };
    }
  });
};

renderHub();
(function enableLockSwipe() {
  var lockScreen = document.getElementById('screen-lock');
  if (!lockScreen) return;
  var startY = 0, currentY = 0, dragging = false;

  function onStart(y) { startY = y; currentY = y; dragging = true; lockScreen.style.transition = 'none'; }
  function onMove(y) {
    if (!dragging) return;
    currentY = y;
    var diff = currentY - startY;
    if (diff < 0) {
      lockScreen.style.transform = 'translateY(' + diff + 'px)';
      lockScreen.style.opacity = Math.max(0.2, 1 + diff / 450);
    }
  }
  function onEnd() {
    if (!dragging) return;
    dragging = false;
    var diff = currentY - startY;
    lockScreen.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
    if (diff < -80) {
      lockScreen.style.transform = 'translateY(-100%)';
      lockScreen.style.opacity = '0';
      setTimeout(function() { goHome(); lockScreen.style.transform = ''; lockScreen.style.opacity = ''; }, 280);
    } else {
      lockScreen.style.transform = 'translateY(0)';
      lockScreen.style.opacity = '1';
    }
  }

  lockScreen.addEventListener('touchstart', function(e) { onStart(e.touches[0].clientY); }, { passive: true });
  lockScreen.addEventListener('touchmove', function(e) { onMove(e.touches[0].clientY); }, { passive: true });
  lockScreen.addEventListener('touchend', onEnd);
  lockScreen.addEventListener('mousedown', function(e) { onStart(e.clientY); });
  window.addEventListener('mousemove', function(e) { onMove(e.clientY); });
  window.addEventListener('mouseup', onEnd);
})();

var wpTargetMode = 'both';
var savedLockWallpapers = {};
var savedHomeWallpapers = {};
var uHostWp = ["images", "unsplash", "com"].join(".");

var themesCatalog = [
  { label: "Nuvens Pastel ☁️", url: "https://" + uHostWp + "/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&w=600&q=85" },
  { label: "Sakura Clean 🌸", url: "https://" + uHostWp + "/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=600&q=85" },
  { label: "Céu Rosé Suave 🌷", url: "https://" + uHostWp + "/photo-1517483000871-1dbf64a6e1c6?auto=format&fit=crop&w=600&q=85" },
  { label: "Minimalista Bege 🤍", url: "https://" + uHostWp + "/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=85" },
  { label: "Gatinho Fofo 🐱", url: "https://" + uHostWp + "/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=85" },
  { label: "Cachorrinho 🐶", url: "https://" + uHostWp + "/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=85" },
  { label: "Praia Calma 🌊", url: "https://" + uHostWp + "/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=85" },
  { label: "Lavanda Clean 💜", url: "https://" + uHostWp + "/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=600&q=85" },
  { label: "Gatinho Branco 🐾", url: "https://" + uHostWp + "/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=85" },
  { label: "Filhote Fofo 🐕", url: "https://" + uHostWp + "/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=85" },
  { label: "Herói & Aranha 🕷️", url: "https://" + uHostWp + "/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=600&q=85" },
  { label: "Cavaleiro Noturno 🦇", url: "https://" + uHostWp + "/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=600&q=85" },
  { label: "Armadura Tech ⚡", url: "https://" + uHostWp + "/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=600&q=85" },
  { label: "Cosplay Heroína 🦸‍♀️", url: "https://" + uHostWp + "/photo-1608889175123-8ee362201f81?auto=format&fit=crop&w=600&q=85" },
  { label: "Metrópole Heróis 🏙️", url: "https://" + uHostWp + "/photo-1519608487953-ef993c834017?auto=format&fit=crop&w=600&q=85" },
  { label: "Trovão & Energia ⚡", url: "https://" + uHostWp + "/photo-1605806616949-1e87b487fc2f?auto=format&fit=crop&w=600&q=85" }
];

function setWpTarget(mode, btn) {
  wpTargetMode = mode;
  document.querySelectorAll('#app-temas .pill').forEach(function(p) { p.classList.remove('active'); });
  if (btn) btn.classList.add('active');
}

function applyStoryWallpapers(storyId) {
  var lockUrl = savedLockWallpapers[storyId];
  var homeUrl = savedHomeWallpapers[storyId];
  var lockEl = document.getElementById('screen-lock');
  var homeEl = document.getElementById('screen-home');

  if (lockEl && lockUrl) {
    lockEl.style.setProperty('background', "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.55)), url('" + lockUrl + "') center / cover no-repeat", 'important');
  }
  if (homeEl && homeUrl) {
    homeEl.style.setProperty('background', "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.55)), url('" + homeUrl + "') center / cover no-repeat", 'important');
  }
}

function chooseThemeWallpaper(url) {
  if (!currentStoryId) return;
  if (wpTargetMode === 'both' || wpTargetMode === 'lock') savedLockWallpapers[currentStoryId] = url;
  if (wpTargetMode === 'both' || wpTargetMode === 'home') savedHomeWallpapers[currentStoryId] = url;
  applyStoryWallpapers(currentStoryId);
  alert("Papel de parede aplicado! ✨");
}

function randomizeCurrentWallpaper() {
  var item = themesCatalog[Math.floor(Math.random() * themesCatalog.length)];
  chooseThemeWallpaper(item.url);
}

function loadMoreAnimeWallpapers(grid) {
  var baseAnime = "https://" + ["nekos", "best"].join(".") + "/api/v2/";
  ['husbando', 'waifu'].forEach(function(type) {
    fetch(baseAnime + type + "?amount=8").then(function(r) { return r.json(); }).then(function(d) {
      if (d && d.results) {
        d.results.forEach(function(art) {
          var card = document.createElement('div');
          card.style.cssText = "height:155px; border-radius:14px; overflow:hidden; position:relative; cursor:pointer; border:2px solid #8b5cf6;";
          var label = (type === 'husbando' ? 'Anime Boy ✨' : 'Anime Girl 🌸');
          card.innerHTML = '<img src="' + art.url + '" style="width:100%; height:100%; object-fit:cover;" /><span style="position:absolute; bottom:0; left:0; right:0; background:rgba(139,92,246,0.88); padding:5px; font-size:11px; text-align:center;">' + label + '</span>';
          card.onclick = function() { chooseThemeWallpaper(art.url); };
          grid.appendChild(card);
        });
      }
    }).catch(function() {});
  });
}

function renderTemasApp() {
  var grid = document.getElementById('temas-grid');
  if (!grid) return;
  grid.innerHTML = '';

  var moreBtn = document.createElement('button');
  moreBtn.style.cssText = "grid-column: 1 / -1; background: linear-gradient(90deg, #8b5cf6, #ec4899); color: #fff; border: none; padding: 10px; border-radius: 12px; font-weight: bold; font-size: 12px; cursor: pointer;";
  moreBtn.textContent = "✨ Carregar +16 Personagens de Anime";
  moreBtn.onclick = function() { loadMoreAnimeWallpapers(grid); };
  grid.appendChild(moreBtn);

  loadMoreAnimeWallpapers(grid);

  themesCatalog.forEach(function(item) {
    var card = document.createElement('div');
    card.style.cssText = "height:155px; border-radius:14px; overflow:hidden; position:relative; cursor:pointer; border:2px solid rgba(255,255,255,0.15);";
    card.innerHTML = '<img src="' + item.url + '" style="width:100%; height:100%; object-fit:cover;" /><span style="position:absolute; bottom:0; left:0; right:0; background:rgba(0,0,0,0.68); padding:5px; font-size:11px; text-align:center;">' + item.label + '</span>';
    card.onclick = function() { chooseThemeWallpaper(item.url); };
    grid.appendChild(card);
  });
}

(function enableDynamicWallpapers() {
  try {
    savedLockWallpapers = JSON.parse(localStorage.getItem('livessim_lock_wp') || '{}');
    savedHomeWallpapers = JSON.parse(localStorage.getItem('livessim_home_wp') || '{}');
  } catch (e) {}

  chooseThemeWallpaper = function(url) {
    if (!currentStoryId) return;
    if (wpTargetMode === 'both' || wpTargetMode === 'lock') savedLockWallpapers[currentStoryId] = url;
    if (wpTargetMode === 'both' || wpTargetMode === 'home') savedHomeWallpapers[currentStoryId] = url;
    try {
      localStorage.setItem('livessim_lock_wp', JSON.stringify(savedLockWallpapers));
      localStorage.setItem('livessim_home_wp', JSON.stringify(savedHomeWallpapers));
    } catch (e) {}
    applyStoryWallpapers(currentStoryId);
    alert("Papel de parede salvo permanentemente! ✨");
  };

  var origOpenApp = openApp;
  openApp = function(app, cid) {
    if (app === 'temas') renderTemasApp();
    origOpenApp(app, cid);
  };

  var origExit = exitToHub;
  exitToHub = function() {
    var phoneEl = document.getElementById('phone-container');
    if (phoneEl) phoneEl.style.setProperty('background', '#0c0b10', 'important');
    origExit();
  };

  var origStart = startStory;
  startStory = function(storyId) {
    origStart(storyId);
    if (savedLockWallpapers[storyId] || savedHomeWallpapers[storyId]) {
      applyStoryWallpapers(storyId);
      return;
    }

    var num = parseInt(storyId.split('_')[1]) || 1;
    var fixedPick = themesCatalog[num % themesCatalog.length].url;
    savedLockWallpapers[storyId] = fixedPick;
    savedHomeWallpapers[storyId] = fixedPick;
    try {
      localStorage.setItem('livessim_lock_wp', JSON.stringify(savedLockWallpapers));
      localStorage.setItem('livessim_home_wp', JSON.stringify(savedHomeWallpapers));
    } catch (e) {}
    applyStoryWallpapers(storyId);
  };
})();
function openMyXProfile() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var myName = (s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você";
  var myHandle = "@" + myName.toLowerCase().replace(/[^a-z0-9]/g, '');

  openXUserProfile(myName, myHandle, "#8b5cf6", true, "Conta oficial ✨ | Vivendo cada capítulo", "1,5 mi");
  document.getElementById('xp-follow-btn').style.display = 'none';
  document.getElementById('xp-avatar-box').innerHTML = '<img src="' + s.cover + '" style="width:64px; height:64px; border-radius:50%; border:3px solid #fff; object-fit:cover;" />';

  var pList = document.getElementById('xp-posts-list');
  pList.innerHTML = '';
  var myTweets = s.tweets.filter(function(t) { return t.author === myName; });
  if (myTweets.length === 0) {
    pList.innerHTML = '<p style="text-align:center; color:#536471; padding:24px; font-size:13px;">Você ainda não postou nada no 𝕏.</p>';
  } else {
    myTweets.forEach(function(t) {
      pList.innerHTML += '<div style="padding:12px 16px; border-bottom:1px solid #eff3f4;"><strong style="font-size:13px;">' + t.author + '</strong> <span style="color:#536471; font-size:12px;">' + t.handle + ' · ' + t.time + '</span><p style="font-size:13.5px; margin:6px 0 0;">' + t.text + '</p></div>';
    });
  }
}

// Garante que clicar em qualquer post do feed abra a thread de comentários
document.addEventListener('click', function(e) {
  var feed = document.getElementById('xtrends-feed');
  if (!feed || !feed.contains(e.target)) return;

  // Ignora se clicou na foto, no nome ou nos botões de 💬, 🔁, ♡
  if (e.target.tagName === 'IMG' || e.target.tagName === 'STRONG' || e.target.tagName === 'SPAN') return;

  var card = e.target.closest('#xtrends-feed > div');
  if (card) {
    var hasRefreshBar = feed.firstElementChild && feed.firstElementChild.textContent.indexOf('Mostrar mais') !== -1;
    var idx = Array.from(feed.children).indexOf(card) - (hasRefreshBar ? 1 : 0);
    if (idx >= 0 && typeof openXThread === 'function') {
      openXThread(idx);
    }
  }
});

// Garante que clicar em Like ou Retweet no post do feed funcione sem abrir a thread
var origToggleLike = toggleLikeTweet;
toggleLikeTweet = function(idx) {
  if (window.event) window.event.stopPropagation();
  origToggleLike(idx);
};

var origToggleRT = toggleRetweet;
toggleRetweet = function(idx) {
  if (window.event) window.event.stopPropagation();
  origToggleRT(idx);
};
// === X (TWITTER) 100% INTERATIVO E PRECISO ===
function toggleLikeTweet(idx, e) {
  if (e) e.stopPropagation();
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s || !s.tweets[idx]) return;
  var t = s.tweets[idx];
  t.liked = !t.liked;
  t.likes = (t.likes || 0) + (t.liked ? 1 : -1);
  renderXTrends();
  if (!document.getElementById('x-thread-view').classList.contains('hidden')) renderXThread();
}

function toggleRetweet(idx, e) {
  if (e) e.stopPropagation();
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s || !s.tweets[idx]) return;
  var t = s.tweets[idx];
  t.retweeted = !t.retweeted;
  t.retweets = (t.retweets || 0) + (t.retweeted ? 1 : -1);
  renderXTrends();
  if (!document.getElementById('x-thread-view').classList.contains('hidden')) renderXThread();
}

function toggleBookmarkTweet(idx, e) {
  if (e) e.stopPropagation();
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s || !s.tweets[idx]) return;
  var t = s.tweets[idx];
  t.bookmarked = !t.bookmarked;
  t.bookmarks = (t.bookmarks || 553) + (t.bookmarked ? 1 : -1);
  renderXTrends();
  if (!document.getElementById('x-thread-view').classList.contains('hidden')) renderXThread();
}

renderXTrends = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var myAvatar = document.getElementById('x-my-avatar');
  if (myAvatar) myAvatar.src = s.cover;

  if (!s.xCleanSeeded) {
    s.xCleanSeeded = true;
    var partner = s.chats.main.name;
    s.tweets = [
      {
        author: "noctis_files", handle: "@noctis_files", avatar: getAIImage("night", 11),
        text: "gente o post do Mike da equipe de palco... \"encontraram " + partner + " andando com um bilhete secreto na mão\"?? alguém investiga por favor 🚨",
        time: "7 h", comments: 4, retweets: 209, likes: 2927, views: "47,2 mil", bookmarks: 84, liked: false, retweeted: false, bookmarked: false, replies: []
      },
      {
        author: "Mike | equipe de palco", handle: "@mike_stagecrew", avatar: getAIImage("stage", 12),
        text: "coisa fofa ontem no backstage: " + partner + " estava andando de um lado pro outro esperando encontrar alguém especial. tava bem determinado(a), não esperava 😂",
        time: "7 h", comments: 12, retweets: 186, likes: 2599, views: "41,7 mil", bookmarks: 62, liked: false, retweeted: false, bookmarked: false, replies: []
      },
      {
        author: "AfterHours Fofoca", handle: "@afterhours_tea", avatar: getAIImage("gossip", 13),
        text: "👀 dizem que marcaram uma reunião de última hora hoje cedo, e um nome na lista é muito interessante. hmm...",
        time: "9 h", comments: 230, retweets: 64, likes: 890, views: "28,4 mil", bookmarks: 41, liked: false, retweeted: false, bookmarked: false, replies: []
      },
      {
        author: "Diário VIP", handle: "@diariopop_now", avatar: getAIImage("news", 14),
        text: "📰 Urgente hoje: rumores ligando " + partner + " a um romance secreto ganham força e vídeo já passa de 800 mil views em uma noite!",
        time: "11 h", comments: 45, retweets: 107, likes: 1500, views: "24,1 mil", bookmarks: 95, liked: false, retweeted: false, bookmarked: false, replies: []
      }
    ];
  }

  var feed = document.getElementById('xtrends-feed');
  feed.innerHTML = '';

  s.tweets.forEach(function(t, i) {
    var div = document.createElement('div');
    div.style.cssText = "display:flex; gap:10px; padding:12px 14px; border-bottom:1px solid #eff3f4; background:#ffffff; cursor:pointer;";
    div.onclick = function() { openXThread(i); };

    var av = t.avatar
      ? '<img src="' + t.avatar + '" onclick="event.stopPropagation(); openXUserProfile(\'' + t.author.replace(/'/g, "") + '\', \'' + t.handle + '\', \'#1d9bf0\', true)" style="width:38px; height:38px; border-radius:50%; object-fit:cover; flex-shrink:0;" />'
      : '<div onclick="event.stopPropagation(); openXUserProfile(\'' + t.author.replace(/'/g, "") + '\', \'' + t.handle + '\', \'' + (t.color || '#1d9bf0') + '\', true)" style="width:38px; height:38px; border-radius:50%; background:' + (t.color || '#1d9bf0') + '; color:#fff; font-weight:bold; display:flex; align-items:center; justify-content:center; flex-shrink:0;">' + t.author.charAt(0) + '</div>';

    div.innerHTML =
      av +
      '<div style="flex:1; min-width:0;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<div style="font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><strong onclick="event.stopPropagation(); openXUserProfile(\'' + t.author.replace(/'/g, "") + '\', \'' + t.handle + '\', \'#1d9bf0\', true)" style="color:#0f172a;">' + t.author + '</strong> <span style="color:#536471;">' + t.handle + ' · ' + (t.time || '7 h') + '</span></div>' +
          '<span style="color:#536471; font-size:12px;">•••</span>' +
        '</div>' +
        '<p style="font-size:13.5px; color:#0f172a; line-height:1.38; margin:3px 0 8px;">' + t.text + '</p>' +
        '<div style="display:flex; justify-content:space-between; color:#536471; font-size:12px; max-width:96%;">' +
          '<span onclick="event.stopPropagation(); openXThread(' + i + ');" style="cursor:pointer;">💬 ' + (t.comments || 0) + '</span>' +
          '<span onclick="toggleRetweet(' + i + ', event)" style="cursor:pointer; color:' + (t.retweeted ? '#00ba7c' : '#536471') + '; font-weight:' + (t.retweeted ? '700' : '400') + ';">🔁 ' + (t.retweets || 0) + '</span>' +
          '<span onclick="toggleLikeTweet(' + i + ', event)" style="cursor:pointer; color:' + (t.liked ? '#f91880' : '#536471') + '; font-weight:' + (t.liked ? '700' : '400') + ';">' + (t.liked ? '❤️' : '♡') + ' ' + (t.likes || 0) + '</span>' +
          '<span>📊 ' + (t.views || '41,7 mil') + '</span>' +
          '<span onclick="toggleBookmarkTweet(' + i + ', event)" style="cursor:pointer; color:' + (t.bookmarked ? '#1d9bf0' : '#536471') + ';">🔖</span>' +
        '</div>' +
      '</div>';
    feed.appendChild(div);
  });

  var mFeed = document.getElementById('x-mentions-feed');
  if (mFeed) {
    mFeed.innerHTML = '';
    (s.xMentions || []).forEach(function(m) {
      var mDiv = document.createElement('div');
      mDiv.style.cssText = "display:flex; gap:10px; padding:12px 14px; border-bottom:1px solid #eff3f4; background:#ffffff;";
      mDiv.innerHTML =
        '<div style="width:36px; height:36px; border-radius:50%; background:' + (m.color || '#8b5cf6') + '; color:#fff; font-weight:bold; display:flex; align-items:center; justify-content:center; flex-shrink:0;">' + m.user.charAt(0).toUpperCase() + '</div>' +
        '<div style="flex:1;">' +
          '<div style="display:flex; justify-content:space-between;"><strong style="font-size:13px; color:#0f172a;">' + m.user + '</strong><span style="font-size:11px; color:#536471;">' + m.time + '</span></div>' +
          '<div style="font-size:11px; color:#536471; margin-bottom:3px;">replied to you</div>' +
          '<p style="font-size:13px; color:#0f172a; line-height:1.35; margin:0;">' + m.text + '</p>' +
        '</div>';
      mFeed.appendChild(mDiv);
    });
  }
};
// === GERADOR DE +5.000 COMENTÁRIOS ÚNICOS E COERENTES PARA CADA POST DO 𝕏 ===
var xCommentUsers = [
  "detetive_fandom", "lua_so_da_gia", "cherry_blossom", "insider_br", "nina_tea",
  "kpop_alert", "viral_tracker", "maju_comenta", "ceticismo_zero", "gabi_archive",
  "vibe_noturna", "sol_de_seul", "teo_comenta", "duda_fofocas", "livia_vip",
  "surtos_24h", "caos_na_tl", "olho_de_aguia", "bia_stan", "rafa_insider",
  "noite_clara", "mel_pop", "leo_trends", "iris_secreta", "gui_news"
];
var xCommentColors = ["#8b5cf6", "#ec4899", "#0284c7", "#10b981", "#dc2626", "#f59e0b", "#6366f1", "#e11d48", "#0d9488", "#7c3aed"];

var xCommentStarts = [
  "Gente pelo amor de Deus,", "Eu sabia!!", "Olha a cara de quem", "Ninguém me convence que",
  "Sério mesmo que", "Tô rindo demais porque", "Alguém me explica como", "A internet inteira parou quando",
  "Eu tava tentando dormir mas", "Não é possível,", "Fala sério,", "Pode anotar o que eu tô dizendo:",
  "Chocada que", "Simplesmente icônico,", "Eu já desconfiava desde ontem que"
];

var xCommentEnds = [
  "isso vai render assunto até o mês que vem!! 👀🔥",
  "a química entre os dois é impossível de esconder 😭❤️",
  "ninguém estava preparado para essa exposição hoje 😂📸",
  "os detalhes dessa história estão entregando tudo 🔍✨",
  "já virou o maior viral da semana inteira 🚨📈",
  "a timeline simplesmente explodiu em segundos 😱💜",
  "não tem como fingir que é só coincidência ☕👀",
  "todo mundo nos bastidores já devia saber disso!! 🔥"
];

var usedXCommentCombos = {};

function buildContextualXReplies(t, myName) {
  var txt = (t.text || "").toLowerCase();
  var author = t.author || "alguém";
  var topicSpecific = [];

  if (t.author === myName) {
    topicSpecific = [
      "OLHA ISSO POSTANDO KKKKK a gente aqui surtando e você escreve \"" + t.text + "\" 😭😂",
      "finalmente apareceu por aqui!! já comeu hoje? descansou? cuida de você 🥺❤️",
      "você não faz ideia do que é ver o mundo inteiro descobrindo o que a gente já sabia 💜✨",
      "ALGUÉM TIRA PRINT DISSO ANTES QUE APAGUE KKKKKK 📸🔥"
    ];
  } else if (txt.includes("bilhete") || txt.includes("backstage") || txt.includes("palco") || txt.includes("mike")) {
    topicSpecific = [
      "o Mike da equipe de palco entregando tudo de bandeja pra gente kkkkkk amo 😂📸",
      "alguém dá um aumento pro Mike por esse flagra nos bastidores!! 👀",
      "quero saber AGORA o que estava escrito nesse bilhete na mão!! 🔍🚨",
      "andando de um lado pro outro esperando alguém especial... quem será?? 😍💜"
    ];
  } else if (txt.includes("reunião") || txt.includes("lista") || txt.includes("hmm")) {
    topicSpecific = [
      "eu só queria ser uma mosquinha nessa sala de reunião hoje cedo 👀☕",
      "essa lista de nomes vai dar o que falar, certeza que vem bomba por aí 🚨",
      "reunião de última hora nunca é à toa... alguém vaza essa lista logo!! 🔥"
    ];
  } else if (txt.includes("vídeo") || txt.includes("romance") || txt.includes("views") || txt.includes("urgente")) {
    topicSpecific = [
      "800 mil views em uma noite não é pra qualquer um, dominou o país inteiro 📈🔥",
      "eu já vi esse vídeo umas 30 vezes hoje e continuo sem acreditar 😭❤️",
      "se isso é só rumor imagina quando assumirem de vez 👀💥"
    ];
  } else if (txt.includes("ensaiando") || txt.includes("música") || txt.includes("album") || txt.includes("festival")) {
    topicSpecific = [
      "esse comeback vai destruir todas as paradas musicais, já tô pronta 🎧🔥",
      "ensaiando até tarde desse jeito... vem coreografia insana por aí!! 💃✨",
      "não aguenta mais esperar, solta pelo menos 5 segundos de prévia!! 🥺🎶"
    ];
  } else {
    topicSpecific = [
      "concordo 100% com o post de " + author + ", falou tudo que a gente tava pensando 👏🔥",
      "não esperava ler isso hoje mas faz todo sentido do mundo 👀✨",
      "a forma como " + author + " sempre traz as melhores atualizações da TL 💜"
    ];
  }

  var results = [];
  var count = 5 + Math.floor(Math.random() * 3); // Gera de 5 a 7 comentários únicos por post

  for (var i = 0; i < count; i++) {
    var user = xCommentUsers[Math.floor(Math.random() * xCommentUsers.length)] + (Math.random() > 0.6 ? "_" + Math.floor(Math.random() * 99) : "");
    var color = xCommentColors[Math.floor(Math.random() * xCommentColors.length)];
    var finalMsg = "";

    if (i < topicSpecific.length) {
      finalMsg = topicSpecific[i];
    } else {
      for (var tries = 0; tries < 10; tries++) {
        var candidate = xCommentStarts[Math.floor(Math.random() * xCommentStarts.length)] + " " + xCommentEnds[Math.floor(Math.random() * xCommentEnds.length)];
        if (!usedXCommentCombos[candidate]) {
          usedXCommentCombos[candidate] = true;
          finalMsg = candidate;
          break;
        }
      }
      if (!finalMsg) finalMsg = xCommentStarts[i % xCommentStarts.length] + " " + xCommentEnds[i % xCommentEnds.length];
    }

    results.push({
      user: user,
      handle: "@" + user.toLowerCase(),
      color: color,
      text: finalMsg,
      time: (1 + i) + " h",
      likes: 45 + Math.floor(Math.random() * 480),
      retweets: 5 + Math.floor(Math.random() * 65),
      views: (180 + Math.floor(Math.random() * 900)) + "",
      liked: false,
      retweeted: false
    });
  }
  return results;
}

openXThread = function(idx) {
  activeXTweetIndex = idx;
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var t = s && s.tweets[idx];
  if (!t) return;

  var myName = (s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você";
  if (!t.uniqueRepliesGenerated) {
    t.uniqueRepliesGenerated = true;
    t.replies = buildContextualXReplies(t, myName);
  }

  var view = document.getElementById('x-thread-view');
  if (view) view.classList.remove('hidden');
  renderXThread();
};
var xCurrentSubTab = 'foryou';

var xCelebAccounts = [
  { name: "KAI • VANTA", handle: "@kai_vanta_official", color: "#111827" },
  { name: "Minji (LUMINA)", handle: "@minji_lumina", color: "#ec4899" },
  { name: "Dante Moretti", handle: "@dante_m_vip", color: "#b45309" },
  { name: "Ravena", handle: "@ravena_music", color: "#6d28d9" },
  { name: "Diário VIP", handle: "@diariovip_now", color: "#059669" },
  { name: "ChartWatch BR", handle: "@chartwatch_br", color: "#2563eb" }
];

var xRegularNames = [
  "Arquivo Fandom", "sunnie_since_debut", "newdebut_lily", "la_local_kim", "lua_so_da_gia",
  "noctis_files", "Mike | equipe de palco", "AfterHours Fofoca", "detetive_fandom",
  "cherry_blossom", "insider_br", "nina_tea", "kpop_alert", "viral_tracker", "maju_comenta"
];

var xNaturalPosts = [
  "ninguém estava preparado para o que acabou de acontecer nos bastidores hoje 👀🔥",
  "alguém me explica como esse vídeo já passou de 1 milhão de views em duas horas?! 🚨📈",
  "os olhares durante a entrevista entregaram absolutamente tudo, não tem como negar 😭❤️",
  "fontes próximas confirmaram que vem anúncio gigante ainda essa semana ✨🎶",
  "a timeline inteira parou pra comentar essa aparição surpresa de hoje 😱💜",
  "eu tava tentando dormir mas o fandom descobriu uma pista nova e agora ninguém dorme 🔍😂",
  "sério mesmo que ninguém vai falar sobre a química absurda nessa foto?! 🔥📸",
  "melhor época pra acompanhar essa história, todo dia uma reviravolta diferente ☕👀",
  "ensaiando até tarde no estúdio hoje... vocês não perdem por esperar 🎧🔥",
  "vazou uma foto dos bastidores e a internet simplesmente travou agora pouco 😱📸"
];

function generateMoreForYouPosts(count, partnerName) {
  var cleanPartner = partnerName.replace(/❤️/g, '').trim();
  var batch = [];
  for (var i = 0; i < count; i++) {
    var isCeleb = (i % 5 === 0);
    var isFandomStar = (!isCeleb && i % 2 === 0);
    var displayName, handle, color;

    if (isCeleb) {
      var celeb = xCelebAccounts[Math.floor(Math.random() * xCelebAccounts.length)];
      displayName = celeb.name;
      handle = celeb.handle;
      color = celeb.color;
    } else {
      var base = xRegularNames[Math.floor(Math.random() * xRegularNames.length)];
      displayName = isFandomStar ? base : base + "_" + Math.floor(Math.random() * 99);
      handle = "@" + displayName.toLowerCase().replace(/[^a-z0-9_]/g, '');
      color = xCommentColors[Math.floor(Math.random() * xCommentColors.length)];
    }

    var basePost = xNaturalPosts[Math.floor(Math.random() * xNaturalPosts.length)];
    var text = (!isCeleb && Math.random() < 0.25)
      ? "gente, sobre " + cleanPartner + ": " + basePost
      : basePost;

    var commentCount = isCeleb ? (1150 + Math.floor(Math.random() * 2400)) :
                       isFandomStar ? (180 + Math.floor(Math.random() * 450)) :
                       (3 + Math.floor(Math.random() * 18));

    batch.push({
      author: displayName,
      handle: handle,
      color: color,
      isCeleb: isCeleb,
      isFandomStar: isFandomStar,
      text: text,
      time: (1 + Math.floor(Math.random() * 12)) + " h",
      comments: commentCount,
      retweets: isCeleb ? (2400 + Math.floor(Math.random() * 5000)) : (15 + Math.floor(Math.random() * 300)),
      likes: isCeleb ? (18500 + Math.floor(Math.random() * 40000)) : (80 + Math.floor(Math.random() * 2500)),
      views: isCeleb ? "1,4 mi" : (12 + Math.floor(Math.random() * 90)) + ",3 mil",
      liked: false,
      retweeted: false,
      replies: []
    });
  }
  return batch;
}

switchXSub = function(sub, btn) {
  xCurrentSubTab = sub;
  document.querySelectorAll('#x-sub-tabs button').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  renderXTrends();
};

function loadMoreXComments() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var t = s && s.tweets[activeXTweetIndex];
  if (!t) return;
  var myName = (s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você";
  for (var k = 0; k < 25; k++) {
    var extra = buildContextualXReplies(t, myName);
    t.replies = t.replies.concat(extra);
  }
  renderXThread();
}

openXThread = function(idx) {
  activeXTweetIndex = idx;
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var t = s && s.tweets[idx];
  if (!t) return;

  var myName = (s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você";
  if (!t.scaledRepliesReady) {
    t.scaledRepliesReady = true;
    t.replies = [];
    var batches = (t.isCeleb || t.author === myName || (t.comments && t.comments >= 1000)) ? 8 :
                  (t.isFandomStar || (t.comments && t.comments >= 100)) ? 3 : 1;

    for (var b = 0; b < batches; b++) {
      t.replies = t.replies.concat(buildContextualXReplies(t, myName));
    }
    if (t.isCeleb || t.author === myName) {
      t.comments = Math.max(t.comments || 0, 1248);
    }
  }

  var view = document.getElementById('x-thread-view');
  if (view) view.classList.remove('hidden');
  renderXThread();
};

var origRenderXThreadScale = renderXThread;
renderXThread = function() {
  origRenderXThreadScale();
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var t = s && s.tweets[activeXTweetIndex];
  var box = document.getElementById('x-thread-scroll');
  if (!t || !box) return;

  var remaining = (t.comments || 0) - (t.replies ? t.replies.length : 0);
  if (remaining > 0) {
    var moreDiv = document.createElement('div');
    moreDiv.style.cssText = "text-align:center; padding:14px; color:#1d9bf0; font-size:13px; font-weight:700; cursor:pointer; background:#f8fafc;";
    moreDiv.textContent = "💬 Mostrar mais comentários (" + remaining + " restantes de " + t.comments + ")";
    moreDiv.onclick = loadMoreXComments;
    box.appendChild(moreDiv);
  }
};
renderXTrends = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var myAvatar = document.getElementById('x-my-avatar');
  if (myAvatar) myAvatar.src = s.cover;

  if (!s.xHugeFeedReady) {
    s.xHugeFeedReady = true;
    var partner = s.chats.main.name;
    s.tweets = generateMoreForYouPosts(35, partner);
  }

  var feed = document.getElementById('xtrends-feed');
  feed.innerHTML = '';

  var listToShow = [];
  s.tweets.forEach(function(t, realIdx) {
    if (xCurrentSubTab === 'following') {
      if (followedXHandles[t.handle]) {
        listToShow.push({ tweet: t, index: realIdx });
      }
    } else {
      listToShow.push({ tweet: t, index: realIdx });
    }
  });

  if (xCurrentSubTab === 'following' && listToShow.length === 0) {
    feed.innerHTML = '<div style="text-align:center; padding:40px 20px; color:#536471;"><strong style="display:block; color:#0f172a; font-size:15px; margin-bottom:6px;">Você ainda não segue ninguém</strong><span style="font-size:13px;">Entre no perfil de um famoso ou fã na aba "Para você" e clique em Seguir para ver os posts aqui!</span></div>';
    return;
  }

  listToShow.forEach(function(entry) {
    var t = entry.tweet;
    var i = entry.index;
    var div = document.createElement('div');
    div.style.cssText = "display:flex; gap:10px; padding:12px 14px; border-bottom:1px solid #eff3f4; background:#ffffff; cursor:pointer;";
    div.onclick = function() { openXThread(i); };

    var safeAuthor = t.author.replace(/'/g, "");
    var av = t.avatar
      ? '<img src="' + t.avatar + '" onclick="event.stopPropagation(); openXUserProfile(\'' + safeAuthor + '\', \'' + t.handle + '\', \'#1d9bf0\', ' + (!!t.isCeleb) + ')" style="width:38px; height:38px; border-radius:50%; object-fit:cover; flex-shrink:0;" />'
      : '<div onclick="event.stopPropagation(); openXUserProfile(\'' + safeAuthor + '\', \'' + t.handle + '\', \'' + (t.color || '#1d9bf0') + '\', ' + (!!t.isCeleb) + ')" style="width:38px; height:38px; border-radius:50%; background:' + (t.color || '#1d9bf0') + '; color:#fff; font-weight:bold; display:flex; align-items:center; justify-content:center; flex-shrink:0;">' + t.author.charAt(0) + '</div>';

    var verifiedMark = t.isCeleb ? ' <span style="color:#1d9bf0; font-size:12px;">✔</span>' : '';
    var commentsLabel = t.comments >= 1000 ? (t.comments / 1000).toFixed(1).replace('.', ',') + ' mil' : (t.comments || 0);
    var likesLabel = t.likes >= 1000 ? (t.likes / 1000).toFixed(1).replace('.', ',') + ' mil' : (t.likes || 0);

    div.innerHTML =
      av +
      '<div style="flex:1; min-width:0;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<div style="font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><strong onclick="event.stopPropagation(); openXUserProfile(\'' + safeAuthor + '\', \'' + t.handle + '\', \'' + (t.color || '#1d9bf0') + '\', ' + (!!t.isCeleb) + ')" style="color:#0f172a;">' + t.author + '</strong>' + verifiedMark + ' <span style="color:#536471;">' + t.handle + ' · ' + (t.time || '3 h') + '</span></div>' +
          '<span style="color:#536471; font-size:12px;">•••</span>' +
        '</div>' +
        '<p style="font-size:13.5px; color:#0f172a; line-height:1.38; margin:3px 0 8px;">' + t.text + '</p>' +
        '<div style="display:flex; justify-content:space-between; color:#536471; font-size:12px; max-width:96%;">' +
          '<span onclick="event.stopPropagation(); openXThread(' + i + ');" style="cursor:pointer;">💬 ' + commentsLabel + '</span>' +
          '<span onclick="toggleRetweet(' + i + ', event)" style="cursor:pointer; color:' + (t.retweeted ? '#00ba7c' : '#536471') + '; font-weight:' + (t.retweeted ? '700' : '400') + ';">🔁 ' + (t.retweets || 0) + '</span>' +
          '<span onclick="toggleLikeTweet(' + i + ', event)" style="cursor:pointer; color:' + (t.liked ? '#f91880' : '#536471') + '; font-weight:' + (t.liked ? '700' : '400') + ';">' + (t.liked ? '❤️' : '♡') + ' ' + likesLabel + '</span>' +
          '<span>📊 ' + (t.views || '41,7 mil') + '</span>' +
          '<span onclick="toggleBookmarkTweet(' + i + ', event)" style="cursor:pointer; color:' + (t.bookmarked ? '#1d9bf0' : '#536471') + ';">🔖</span>' +
        '</div>' +
      '</div>';
    feed.appendChild(div);
  });

  if (xCurrentSubTab === 'foryou') {
    var loadMoreBtn = document.createElement('button');
    loadMoreBtn.style.cssText = "width:100%; padding:14px; background:#f8fafc; border:none; color:#1d9bf0; font-weight:700; font-size:13px; cursor:pointer;";
    loadMoreBtn.textContent = "↻ Carregar +30 novos posts na timeline";
    loadMoreBtn.onclick = function() {
      var extraPosts = generateMoreForYouPosts(30, s.chats.main.name);
      s.tweets = s.tweets.concat(extraPosts);
      renderXTrends();
    };
    feed.appendChild(loadMoreBtn);
  }
};
// === GERADOR DE +30.000 RESPOSTAS ÚNICAS E SEM REPETIÇÃO NO 𝕏 ===
var xRepPart1 = [
  "Gente pelo amor de Deus,", "Eu sabia desde o começo,", "Alguém me explica como", "Sério mesmo que",
  "Tô rindo demais porque", "Ninguém me convence que", "A internet inteira parou quando", "Eu tava tentando dormir mas",
  "Fala sério,", "Pode anotar o que eu tô dizendo:", "Chocada que", "Simplesmente icônico,",
  "Meu coração quase parou quando", "Olha a cara de quem", "Respira fandom porque", "Não tô sabendo lidar,",
  "Alguém tira print disso porque", "Eu já desconfiava ontem que", "Que momento histórico,", "Não é possível,"
];

var xRepPart2ByTheme = {
  bastidores: [
    "esses bastidores sempre entregam muito mais do que mostram nas câmeras",
    "a equipe de produção sempre deixa escapar as melhores pistas sem querer",
    "o clima nos bastidores tá entregando tudo que a gente queria ver",
    "ninguém estava preparado para essa exposição dos bastidores hoje",
    "quem trabalha nos bastidores sabe de absolutamente tudo antes da gente"
  ],
  video: [
    "esse vídeo já virou o maior viral da semana inteira em tempo recorde",
    "eu já assisti esse vídeo umas quarenta vezes seguidas sem piscar",
    "a repercussão desse vídeo dominou todos os assuntos do momento",
    "cada segundo desse vídeo tem um detalhe diferente pra analisar",
    "não tem como ver esse vídeo e fingir que nada aconteceu"
  ],
  romance: [
    "a química entre os dois é impossível de esconder até de longe",
    "esses olhares entregaram tudo que ninguém teve coragem de falar",
    "se isso é só amizade imagina quando resolverem assumir de vez",
    "todo mundo já percebeu que tem sentimento real rolando aí",
    "o jeito que se olham faz qualquer roteiro de filme parecer pouco"
  ],
  musica: [
    "esse próximo lançamento vai destruir todas as paradas musicais",
    "ensaiando até tarde desse jeito vem coreografia e vocal impecáveis",
    "eu não aguento mais esperar por essa novidade no estúdio",
    "já sei que vou ouvir isso no repeat o ano inteiro sem cansar",
    "solta pelo menos cinco segundos de prévia pra salvar o fandom"
  ],
  geral: [
    "todo mundo na timeline só consegue falar sobre esse assunto hoje",
    "cada atualização nova traz uma reviravolta melhor que a anterior",
    "os detalhes dessa história estão fazendo todo sentido agora",
    "a timeline simplesmente explodiu em questão de segundos",
    "ninguém esperava essa atitude tão direta em público hoje"
  ]
};

var xRepPart3 = [
  "e vai render assunto até o mês que vem",
  "e deixou todo mundo sem palavras aqui",
  "e já virou o tópico mais comentado do dia",
  "e ninguém consegue parar de comentar sobre isso",
  "e eu tô surtando aqui no quarto lendo tudo",
  "e simplesmente salvou a minha semana inteira",
  "e provou que a gente tava certo desde o início",
  "e fez o fandom inteiro acordar na hora"
];

var xRepEmojis = ["😭❤️", "👀🔥", "😂📸", "😱💜", "🚨📈", "✨🎶", "🔍☕", "🥺💕", "👏🔥", "💫"];

var globalUsedXReplies = {};

buildContextualXReplies = function(t, myName) {
  var txt = (t.text || "").toLowerCase();
  var themeKey = "geral";
  if (txt.includes("bastidor") || txt.includes("palco") || txt.includes("foto") || txt.includes("vazou")) themeKey = "bastidores";
  else if (txt.includes("vídeo") || txt.includes("views") || txt.includes("viral")) themeKey = "video";
  else if (txt.includes("química") || txt.includes("olhares") || txt.includes("romance") || txt.includes("entrevista")) themeKey = "romance";
  else if (txt.includes("estúdio") || txt.includes("ensaiando") || txt.includes("anúncio") || txt.includes("música")) themeKey = "musica";

  var middles = xRepPart2ByTheme[themeKey];
  var results = [];
  var count = 6;

  for (var i = 0; i < count; i++) {
    var user = xCommentUsers[Math.floor(Math.random() * xCommentUsers.length)] + "_" + Math.floor(10 + Math.random() * 989);
    var color = xCommentColors[Math.floor(Math.random() * xCommentColors.length)];
    var finalMsg = "";

    // Se o post for SEU, a primeira resposta reage diretamente às suas palavras
    if (i === 0 && t.author === myName) {
      finalMsg = "OLHA QUEM APARECEU POSTANDO \"" + t.text + "\"!! O fandom inteiro surtando agora 😭❤️";
    } else {
      for (var tries = 0; tries < 25; tries++) {
        var p1 = xRepPart1[Math.floor(Math.random() * xRepPart1.length)];
        var p2 = middles[Math.floor(Math.random() * middles.length)];
        var p3 = xRepPart3[Math.floor(Math.random() * xRepPart3.length)];
        var em = xRepEmojis[Math.floor(Math.random() * xRepEmojis.length)];
        var candidate = p1 + " " + p2 + " " + p3 + " " + em;
        if (!globalUsedXReplies[candidate]) {
          globalUsedXReplies[candidate] = true;
          finalMsg = candidate;
          break;
        }
      }
      if (!finalMsg) {
        finalMsg = xRepPart1[i % xRepPart1.length] + " " + middles[i % middles.length] + " " + xRepEmojis[i % xRepEmojis.length];
      }
    }

    results.push({
      user: user,
      handle: "@" + user.toLowerCase(),
      color: color,
      text: finalMsg,
      time: (1 + Math.floor(Math.random() * 9)) + " h",
      likes: 15 + Math.floor(Math.random() * 650),
      retweets: 2 + Math.floor(Math.random() * 95),
      views: (110 + Math.floor(Math.random() * 950)) + "",
      liked: false,
      retweeted: false
    });
  }
  return results;
};
// === GERADOR DE PERFIS E @ ESTILIZADOS IGUAL AO TWITTER REAL ===
var twitterStyleProfiles = [
  { name: "lari 🌙", handle: "@lari_moonlight" },
  { name: "duda.", handle: "@dudacomenta" },
  { name: "sunnie ♡", handle: "@sunnie_luv" },
  { name: "central de fofocas", handle: "@fofocacentral" },
  { name: "vini", handle: "@vinixz_" },
  { name: "bia 🦋", handle: "@bia_butterflies" },
  { name: "nina ☕", handle: "@ninateatime" },
  { name: "gabi", handle: "@gabistan_br" },
  { name: "acervo pop", handle: "@acervopop_br" },
  { name: "luiza ✨", handle: "@luizinha_star" },
  { name: "teo", handle: "@teozinho_twt" },
  { name: "clara 🍒", handle: "@claracherry_" },
  { name: "plantão VIP", handle: "@plantaovip" },
  { name: "maju", handle: "@majuzita_" },
  { name: "kaito", handle: "@kaitovibes" },
  { name: "sofia 🦢", handle: "@sofia_swan" },
  { name: "rafa", handle: "@rafacomenta" },
  { name: "giovanna 🎧", handle: "@giovannabeats" },
  { name: "pedro", handle: "@pedro_offline" },
  { name: "mel 🍯", handle: "@melzinha_honey" },
  { name: "iris 🔮", handle: "@irismystic" },
  { name: "lucas", handle: "@lucas_twt" },
  { name: "mariana 🌸", handle: "@marisakura_" },
  { name: "diário dos bastidores", handle: "@bastidores_tv" },
  { name: "camila", handle: "@camilavip_" },
  { name: "enzo", handle: "@enzox_br" },
  { name: "letícia 💫", handle: "@leticia_cosmos" },
  { name: "hana", handle: "@hanakpop_" },
  { name: "isabela 🧸", handle: "@isabelabear" },
  { name: "fofoca em dia", handle: "@fofocaemdia" }
];

var usedTwitterProfiles = {};

function getStylishTwitterUser() {
  var p = twitterStyleProfiles[Math.floor(Math.random() * twitterStyleProfiles.length)];
  var suffixOptions = ["", "", "", ".", "br", "tv", "hq", "s2"];
  var suf = suffixOptions[Math.floor(Math.random() * suffixOptions.length)];
  return {
    name: p.name,
    handle: p.handle + suf,
    color: xCommentColors[Math.floor(Math.random() * xCommentColors.length)]
  };
}

var origBuildRepliesNames = buildContextualXReplies;
buildContextualXReplies = function(t, myName) {
  var list = origBuildRepliesNames(t, myName);
  list.forEach(function(item) {
    var prof = getStylishTwitterUser();
    item.user = prof.name;
    item.handle = prof.handle;
    item.color = prof.color;
  });
  return list;
};

var origGenPostsNames = generateMoreForYouPosts;
generateMoreForYouPosts = function(count, partnerName) {
  var list = origGenPostsNames(count, partnerName);
  list.forEach(function(post) {
    if (!post.isCeleb) {
      var prof = getStylishTwitterUser();
      post.author = prof.name;
      post.handle = prof.handle;
      post.color = prof.color;
    }
  });
  return list;
};
openXUserProfile = function(name, handle, color, isCeleb, bioText, followersText) {
  activeXProfile = {
    name: name,
    handle: handle,
    color: color || "#1d9bf0",
    isCeleb: !!isCeleb,
    bio: bioText || (isCeleb ? "Perfil oficial verificado ✨" : "Fã-clube oficial & atualizações 24h 💜"),
    followers: followersText || (isCeleb ? "2,4 mi" : "18,5 mil")
  };

  var topName = document.getElementById('xp-top-name');
  if (topName) topName.textContent = name;

  document.getElementById('xp-name').textContent = name;
  document.getElementById('xp-handle').textContent = handle;
  document.getElementById('xp-bio').textContent = activeXProfile.bio;
  document.getElementById('xp-followers-count').textContent = activeXProfile.followers;
  document.getElementById('xp-following-count').textContent = isCeleb ? "24" : "142";
  document.getElementById('xp-verified').style.display = activeXProfile.isCeleb ? 'inline' : 'none';

  document.getElementById('xp-my-buttons').classList.add('hidden');
  document.getElementById('xp-other-actions').classList.remove('hidden');
  document.getElementById('xp-banner-cam').classList.add('hidden');
  document.getElementById('xp-banner').style.background = "linear-gradient(135deg, #1d9bf0, #8b5cf6)";

  document.getElementById('xp-avatar-box').innerHTML =
    '<div style="width:68px; height:68px; border-radius:50%; border:3px solid #ffffff; background:' + activeXProfile.color + '; color:#ffffff; font-size:26px; font-weight:bold; display:flex; align-items:center; justify-content:center;">' + name.charAt(0).toUpperCase() + '</div>';

  updateFollowBtnUI();

  var pList = document.getElementById('xp-posts-list');
  pList.innerHTML = '<div style="padding:12px 16px; border-bottom:1px solid #eff3f4;"><strong style="font-size:13px;">' + name + '</strong> <span style="color:#536471; font-size:12px;">' + handle + ' · 2 h</span><p style="font-size:13.5px; margin:6px 0 0;">' + (activeXProfile.isCeleb ? "Obrigado pelo carinho de sempre, nos vemos em breve no palco! ✨" : "Acompanhando absolutamente tudo o que tá acontecendo hoje!! 😭🔥") + '</p></div>';

  document.getElementById('x-profile-view').classList.remove('hidden');
};

// Garante que clicar na sua fotinha no topo do 𝕏 sempre abra o seu perfil
var myXAvBtn = document.getElementById('x-my-avatar');
if (myXAvBtn) {
  myXAvBtn.onclick = function() { openMyXProfile(); };
}
// === ZERO REPETIÇÃO DE NOMES E TEXTOS NO FEED DO 𝕏 ===
var xFeedStarters = [
  "gente do céu,", "alguém me explica como", "ninguém estava preparado mas", "sério mesmo que",
  "eu tava tentando dormir mas", "a timeline inteira parou quando", "chocada que", "pelo amor de Deus,",
  "todo mundo nos bastidores tá comentando que", "acabei de ver no vídeo viral que", "fala sério,",
  "impossível não surtar depois que", "a internet simplesmente travou agora pouco porque", "olha isso:"
];

var xFeedCores = [
  "vazou uma foto inédita dos bastidores e tá dando o que falar",
  "os olhares durante a entrevista entregaram absolutamente tudo",
  "esse vídeo já passou de 1 milhão de views em menos de duas horas",
  "fontes próximas confirmaram que vem anúncio gigante ainda essa semana",
  "o fandom descobriu uma pista nova e agora ninguém consegue dormir",
  "essa aparição surpresa de hoje virou o maior assunto do momento",
  "ensaiando até tarde no estúdio hoje, vem coisa muito grande por aí",
  "a química nessa foto tá fazendo todo mundo perder o fôlego",
  "marcaram uma reunião de última hora e os rumores já começaram",
  "cada atualização nova traz uma reviravolta melhor que a anterior"
];

var xFeedEndings = [
  "👀🔥", "😭❤️", "🚨📈", "😱📸", "✨🎶", "🔍😂", "☕👀", "💜💫", "🔥📸", "🥺💕"
];

var usedFeedCombos = {};
var usedFeedNames = {};

generateMoreForYouPosts = function(count, partnerName) {
  var cleanPartner = partnerName.replace(/❤️/g, '').trim();
  var batch = [];
  var shuffledProfiles = twitterStyleProfiles.slice().sort(function() { return 0.5 - Math.random(); });

  for (var i = 0; i < count; i++) {
    var isCeleb = (i % 6 === 0);
    var isFandomStar = (!isCeleb && i % 2 === 0);
    var displayName, handle, color;

    if (isCeleb) {
      var celeb = xCelebAccounts[Math.floor(Math.random() * xCelebAccounts.length)];
      displayName = celeb.name;
      handle = celeb.handle;
      color = celeb.color;
    } else {
      var baseProf = shuffledProfiles[i % shuffledProfiles.length];
      var extraTags = ["", " • fã", " (taylor's version)", " ²", " archive", " daily", " updates", " br", " hq", " 24h"];
      var tag = (i >= shuffledProfiles.length) ? extraTags[Math.floor(Math.random() * extraTags.length)] : "";
      displayName = baseProf.name + tag;
      handle = baseProf.handle + (i >= shuffledProfiles.length ? "_" + (i + 1) : "");
      color = xCommentColors[(i * 3) % xCommentColors.length];
    }

    // Garante uma combinação de texto inédita que nunca foi usada
    var finalText = "";
    for (var attempt = 0; attempt < 20; attempt++) {
      var p1 = xFeedStarters[Math.floor(Math.random() * xFeedStarters.length)];
      var p2 = xFeedCores[Math.floor(Math.random() * xFeedCores.length)];
      var p3 = xFeedEndings[Math.floor(Math.random() * xFeedEndings.length)];
      var candidate = p1 + " " + p2 + " " + p3;
      if (!usedFeedCombos[candidate]) {
        usedFeedCombos[candidate] = true;
        finalText = candidate;
        break;
      }
    }
    if (!finalText) finalText = xFeedStarters[i % xFeedStarters.length] + " " + xFeedCores[i % xFeedCores.length] + " ✨";

    if (!isCeleb && Math.random() < 0.22) {
      finalText = "sobre " + cleanPartner + ": " + finalText;
    }

    var commentCount = isCeleb ? (1150 + Math.floor(Math.random() * 2400)) :
                       isFandomStar ? (180 + Math.floor(Math.random() * 450)) :
                       (3 + Math.floor(Math.random() * 18));

    batch.push({
      author: displayName,
      handle: handle,
      color: color,
      isCeleb: isCeleb,
      isFandomStar: isFandomStar,
      text: finalText,
      time: (1 + (i % 11)) + " h",
      comments: commentCount,
      retweets: isCeleb ? (2400 + Math.floor(Math.random() * 5000)) : (15 + Math.floor(Math.random() * 300)),
      likes: isCeleb ? (18500 + Math.floor(Math.random() * 40000)) : (80 + Math.floor(Math.random() * 2500)),
      views: isCeleb ? "1,4 mi" : (12 + Math.floor(Math.random() * 90)) + ",3 mil",
      liked: false,
      retweeted: false,
      replies: []
    });
  }
  return batch;
};
// === CLIQUE DIRETO PARA ABRIR QUALQUER PERFIL NO 𝕏 ===
document.addEventListener('click', function(e) {
  // 1. Se clicou na sua foto no topo do 𝕏 -> abre o Seu Perfil
  if (e.target && e.target.id === 'x-my-avatar') {
    e.stopPropagation();
    if (typeof openMyXProfile === 'function') openMyXProfile();
    return;
  }

  // 2. Se clicou na foto redonda ou no nome em negrito dentro do Feed do 𝕏
  var feedCard = e.target.closest('#xtrends-feed > div');
  if (feedCard && (e.target.tagName === 'IMG' || e.target.tagName === 'STRONG' || (e.target.parentElement === feedCard && e.target.textContent.trim().length === 1))) {
    e.stopPropagation();
    var s = stories.find(function(x) { return x.id === currentStoryId; });
    var feed = document.getElementById('xtrends-feed');
    var idx = Array.from(feed.children).indexOf(feedCard);
    var t = s && s.tweets && s.tweets[idx];
    if (t && typeof openXUserProfile === 'function') {
      openXUserProfile(t.author, t.handle, t.color || '#1d9bf0', !!t.isCeleb, t.bio, t.followers);
    }
  }
}, true);
var myXCustomData = { name: "", handle: "", bio: "", banner: "", avatar: "" };
var currentProfileTab = 'posts';

function shareMyXProfile() {
  var h = document.getElementById('xp-handle').textContent;
  alert("Link do perfil copiado: https://x.com" + h.replace('@', '') + " 🔗✨");
}

function editMyXProfile() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var curName = myXCustomData.name || ((s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você");
  var newName = prompt("Seu nome no 𝕏:", curName);
  if (newName && newName.trim()) {
    myXCustomData.name = newName.trim();
    if (s.specialChat) s.specialChat.stageName = newName.trim();
  }
  var newHandle = prompt("Seu @ (ex: @baek):", myXCustomData.handle || ("@" + curName.toLowerCase().replace(/[^a-z0-9]/g, '')));
  if (newHandle && newHandle.trim()) {
    myXCustomData.handle = newHandle.trim().startsWith('@') ? newHandle.trim() : '@' + newHandle.trim();
  }
  var newBio = prompt("Sua bio:", myXCustomData.bio || "");
  if (newBio !== null) myXCustomData.bio = newBio.trim();
  openMyXProfile();
}

function changeMyXBanner(e) {
  var f = e.target.files[0];
  if (!f) return;
  var r = new FileReader();
  r.onload = function(ev) {
    myXCustomData.banner = ev.target.result;
    document.getElementById('xp-banner').style.backgroundImage = "url('" + ev.target.result + "')";
  };
  r.readAsDataURL(f);
}

function changeMyXAvatar(e) {
  var f = e.target.files[0];
  if (!f) return;
  var r = new FileReader();
  r.onload = function(ev) {
    myXCustomData.avatar = ev.target.result;
    openMyXProfile();
  };
  r.readAsDataURL(f);
}

function switchMyXProfileTab(tab, btn) {
  currentProfileTab = tab;
  ['posts', 'replies', 'retweets', 'likes'].forEach(function(t) {
    var el = document.getElementById('xptab-' + t);
    if (el) {
      el.style.borderBottom = (t === tab) ? '2.5px solid #1d9bf0' : 'none';
      el.style.color = (t === tab) ? '#0f172a' : '#536471';
    }
  });
  renderMyXProfilePosts();
}
function renderMyXProfilePosts() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var pList = document.getElementById('xp-posts-list');
  if (!s || !pList) return;
  var myName = myXCustomData.name || ((s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você");
  var myHandle = myXCustomData.handle || ("@" + myName.toLowerCase().replace(/[^a-z0-9]/g, ''));
  var myPic = myXCustomData.avatar || s.cover;

  var filtered = s.tweets.filter(function(t) {
    if (currentProfileTab === 'posts') return t.author === myName || t.handle === myHandle;
    if (currentProfileTab === 'retweets') return !!t.retweeted;
    if (currentProfileTab === 'likes') return !!t.bookmarked || !!t.liked;
    if (currentProfileTab === 'replies') return t.replies && t.replies.some(function(r) { return r.user === myName; });
    return false;
  });

  pList.innerHTML = '';
  if (filtered.length === 0) {
    pList.innerHTML = '<p style="text-align:center; color:#536471; padding:28px; font-size:13px;">Nenhum item nesta aba ainda.</p>';
    return;
  }

  filtered.forEach(function(t) {
    var realIdx = s.tweets.indexOf(t);
    var card = document.createElement('div');
    card.style.cssText = "display:flex; gap:10px; padding:12px 16px; border-bottom:1px solid #eff3f4; cursor:pointer;";
    card.onclick = function() { openXThread(realIdx); };
    card.innerHTML =
      '<img src="' + (t.avatar || myPic) + '" style="width:38px; height:38px; border-radius:50%; object-fit:cover; flex-shrink:0;" />' +
      '<div style="flex:1;">' +
        '<div style="font-size:13px;"><strong>' + t.author + '</strong> <span style="color:#536471;">' + t.handle + ' · ' + (t.time || 'Agora') + '</span></div>' +
        '<p style="font-size:13.5px; margin:4px 0 8px;">' + t.text + '</p>' +
        '<div style="display:flex; justify-content:space-between; color:#536471; font-size:12px; max-width:94%;">' +
          '<span>💬 ' + (t.comments || 0) + '</span>' +
          '<span onclick="toggleRetweet(' + realIdx + ', event); renderMyXProfilePosts();">🔁 ' + (t.retweets || 0) + '</span>' +
          '<span onclick="toggleLikeTweet(' + realIdx + ', event); renderMyXProfilePosts();">' + (t.liked ? '❤️' : '♡') + ' ' + (t.likes || 0) + '</span>' +
          '<span>📊 ' + (t.views || '151,1 mil') + '</span>' +
          '<span onclick="toggleBookmarkTweet(' + realIdx + ', event); renderMyXProfilePosts();">🔖</span>' +
        '</div>' +
      '</div>';
    pList.appendChild(card);
  });
}

function openMyXProfile() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var myName = myXCustomData.name || ((s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você");
  var myHandle = myXCustomData.handle || ("@" + myName.toLowerCase().replace(/[^a-z0-9]/g, ''));
  var myPic = myXCustomData.avatar || s.cover;

  document.getElementById('xp-name').textContent = myName;
  document.getElementById('xp-handle').textContent = myHandle;
  document.getElementById('xp-bio').textContent = myXCustomData.bio || "";
  document.getElementById('xp-verified').style.display = 'none';
  document.getElementById('xp-following-count').textContent = Object.keys(followedXHandles).filter(function(k) { return followedXHandles[k]; }).length || 42;
  document.getElementById('xp-followers-count').textContent = "125k";

  document.getElementById('xp-my-buttons').classList.remove('hidden');
  document.getElementById('xp-other-actions').classList.add('hidden');
  document.getElementById('xp-banner-cam').classList.remove('hidden');
  document.getElementById('xp-banner').style.background = myXCustomData.banner ? "url('" + myXCustomData.banner + "') center/cover" : "#cfd9de";

  document.getElementById('xp-avatar-box').innerHTML =
    '<label style="cursor:pointer; display:block;" title="Alterar Foto">' +
      '<img src="' + myPic + '" style="width:68px; height:68px; border-radius:50%; border:3px solid #ffffff; object-fit:cover; background:#e2e8f0;" />' +
      '<input type="file" accept="image/*" hidden onchange="changeMyXAvatar(event)" />' +
    '</label>';

  document.getElementById('x-profile-view').classList.remove('hidden');
  renderMyXProfilePosts();
}
// === ABRIR PERFIL AO CLICAR NA FOTO OU NOME DENTRO DO POST ABERTO ===
document.addEventListener('click', function(e) {
  var threadBox = document.getElementById('x-thread-scroll');
  if (!threadBox || !threadBox.contains(e.target)) return;

  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var t = s && s.tweets[activeXTweetIndex];
  if (!t) return;

  var postBlocks = Array.from(threadBox.children);
  var clickedBlock = e.target.closest('#x-thread-scroll > div');
  if (!clickedBlock) return;
  var blockIndex = postBlocks.indexOf(clickedBlock);

  // Verifica se clicou na foto (IMG), na bolinha com inicial ou no nome (STRONG)
  var isAvatarOrName = e.target.tagName === 'IMG' ||
                       e.target.tagName === 'STRONG' ||
                       (e.target.parentElement === clickedBlock && e.target.textContent.trim().length === 1) ||
                       (e.target.parentElement && e.target.parentElement.parentElement === clickedBlock && e.target.textContent.trim().length === 1);

  if (!isAvatarOrName) return;

  e.stopPropagation();
  var myName = myXCustomData.name || ((s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você");

  // 1. Clicou no autor do post principal (bloco 0)
  if (blockIndex === 0) {
    if (t.author === myName) {
      openMyXProfile();
    } else {
      openXUserProfile(t.author, t.handle, t.color || '#1d9bf0', !!t.isCeleb, t.bio, t.followers);
    }
    return;
  }

  // 2. Clicou em quem comentou (blocos 1 em diante)
  var replyIdx = blockIndex - 1;
  var r = t.replies && t.replies[replyIdx];
  if (r) {
    if (r.user === myName) {
      openMyXProfile();
    } else {
      openXUserProfile(r.user, r.handle || ('@' + r.user.toLowerCase().replace(/[^a-z0-9_]/g, '')), r.color || '#8b5cf6', false);
    }
  }
}, true);
// === DMS DO 𝕏 IGUAIS AO TWITTER REAL (LISTA + CHAT IDENTIFICADO) ===
var activeXDMIndex = 0;

function ensureXDMThreads(s) {
  if (s.xDMThreads) return;
  var partner = s.chats.main;
  var pHandle = "@" + partner.name.replace(/❤️/g, '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');

  s.xDMThreads = [
    {
      name: partner.name.replace(/❤️/g, '').trim(),
      handle: pHandle,
      avatar: partner.avatar,
      color: "#8b5cf6",
      isCeleb: true,
      time: "Agora",
      unread: true,
      messages: [
        { from: "them", text: "Vi o que está rolando na timeline hoje... podemos conversar em segredo por aqui? 👀", time: "21:18" }
      ]
    },
    {
      name: "KAI • VANTA",
      handle: "@kai_vanta_official",
      color: "#111827",
      isCeleb: true,
      time: "1 h",
      unread: true,
      messages: [
        { from: "them", text: "E aí! Vi seu perfil por aqui agora pouco. Curti demais seu trabalho, bora marcar algo qualquer dia ✨", time: "20:10" }
      ]
    },
    {
      name: "central de fofocas",
      handle: "@fofocacentral",
      color: "#ec4899",
      isCeleb: false,
      time: "3 h",
      unread: false,
      messages: [
        { from: "them", text: "Oi! Recebemos uma informação exclusiva dos bastidores sobre você e queríamos confirmar antes de postar 👀📸", time: "18:45" }
      ]
    },
    {
      name: "sunnie ♡",
      handle: "@sunnie_luv",
      color: "#f59e0b",
      isCeleb: false,
      time: "Ontem",
      unread: false,
      messages: [
        { from: "them", text: "Só passei pra dizer que te acompanho desde o começo e te admiro muito 💜🥺", time: "Ontem" }
      ]
    }
  ];
}

function renderXDMList() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  ensureXDMThreads(s);

  document.getElementById('x-dm-list-screen').classList.remove('hidden');
  document.getElementById('x-dm-chat-screen').classList.add('hidden');
  document.getElementById('x-header-title').textContent = 'Mensagens';

  var q = (document.getElementById('x-dm-search').value || '').toLowerCase();
  var listEl = document.getElementById('x-dm-threads-list');
  listEl.innerHTML = '';

  s.xDMThreads.forEach(function(th, idx) {
    if (q && th.name.toLowerCase().indexOf(q) === -1 && th.handle.toLowerCase().indexOf(q) === -1) return;
    var lastMsg = th.messages[th.messages.length - 1];
    var avHtml = th.avatar
      ? '<img src="' + th.avatar + '" style="width:44px; height:44px; border-radius:50%; object-fit:cover; flex-shrink:0;" />'
      : '<div style="width:44px; height:44px; border-radius:50%; background:' + th.color + '; color:#fff; font-weight:bold; font-size:16px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">' + th.name.charAt(0).toUpperCase() + '</div>';

    var verified = th.isCeleb ? ' <span style="color:#1d9bf0; font-size:12px;">✔</span>' : '';
    var dot = th.unread ? '<span style="width:8px; height:8px; border-radius:50%; background:#1d9bf0; flex-shrink:0;"></span>' : '';

    var row = document.createElement('div');
    row.style.cssText = "display:flex; align-items:center; gap:10px; padding:12px 14px; border-bottom:1px solid #eff3f4; cursor:pointer; background:" + (th.unread ? '#f8fafc' : '#ffffff') + ";";
    row.innerHTML =
      avHtml +
      '<div style="flex:1; min-width:0;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2px;">' +
          '<div style="font-size:13.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><strong style="color:#0f172a;">' + th.name + '</strong>' + verified + ' <span style="color:#536471; font-size:12px;">' + th.handle + '</span></div>' +
          '<span style="font-size:11px; color:#536471; flex-shrink:0;">' + th.time + '</span>' +
        '</div>' +
        '<p style="font-size:13px; color:' + (th.unread ? '#0f172a' : '#536471') + '; font-weight:' + (th.unread ? '600' : '400') + '; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin:0;">' + lastMsg.text + '</p>' +
      '</div>' +
      dot;
    row.onclick = function() { openXDMThread(idx); };
    listEl.appendChild(row);
  });
}

function openXDMThread(idx) {
  activeXDMIndex = idx;
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var th = s.xDMThreads[idx];
  if (!th) return;
  th.unread = false;

  document.getElementById('x-dm-list-screen').classList.add('hidden');
  document.getElementById('x-dm-chat-screen').classList.remove('hidden');

  document.getElementById('xdm-chat-name').textContent = th.name;
  document.getElementById('xdm-chat-handle').textContent = th.handle;
  document.getElementById('xdm-chat-verified').style.display = th.isCeleb ? 'inline' : 'none';
  document.getElementById('xdm-chat-avatar').innerHTML = th.avatar
    ? '<img src="' + th.avatar + '" style="width:34px; height:34px; border-radius:50%; object-fit:cover;" />'
    : '<div style="width:34px; height:34px; border-radius:50%; background:' + th.color + '; color:#fff; font-weight:bold; display:flex; align-items:center; justify-content:center;">' + th.name.charAt(0).toUpperCase() + '</div>';

  var box = document.getElementById('x-dm-messages');
  box.innerHTML = '';
  th.messages.forEach(function(m) {
    var wrap = document.createElement('div');
    wrap.style.cssText = m.from === 'me' ? "align-self:flex-end; max-width:78%;" : "align-self:flex-start; max-width:78%;";
    var bubbleStyle = m.from === 'me'
      ? "background:#1d9bf0; color:#ffffff; padding:9px 14px; border-radius:18px 18px 4px 18px; font-size:13.5px; line-height:1.35;"
      : "background:#eff3f4; color:#0f172a; padding:9px 14px; border-radius:18px 18px 18px 4px; font-size:13.5px; line-height:1.35;";
    wrap.innerHTML = '<div style="' + bubbleStyle + '">' + m.text + '</div><div style="font-size:10px; color:#536471; margin-top:2px; text-align:' + (m.from === 'me' ? 'right' : 'left') + ';">' + (m.time || 'Agora') + '</div>';
    box.appendChild(wrap);
  });
  box.scrollTop = box.scrollHeight;
}

function closeXDMThread() {
  renderXDMList();
}

function openXProfileFromDM() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var th = s && s.xDMThreads[activeXDMIndex];
  if (th) openXUserProfile(th.name, th.handle, th.color, th.isCeleb);
}

var origSwitchXTabDM = switchXTab;
switchXTab = function(tab) {
  origSwitchXTabDM(tab);
  if (tab === 'dm') renderXDMList();
};

sendXDM = function() {
  var inp = document.getElementById('x-dm-input');
  var txt = inp.value.trim();
  if (!txt) return;
  inp.value = '';

  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var th = s.xDMThreads[activeXDMIndex];
  th.messages.push({ from: 'me', text: txt, time: 'Agora' });
  th.time = 'Agora';
  openXDMThread(activeXDMIndex);

  setTimeout(function() {
    var replyText = th.isCeleb
      ? "Ainda bem que você respondeu! Vamos manter essa conversa só entre a gente por aqui... 👀✨"
      : "NÃO ACREDITO QUE VOCÊ ME RESPONDEU NA DM!! Vou guardar esse print pra sempre 😭💜";
    th.messages.push({ from: 'them', text: replyText, time: 'Agora' });
    openXDMThread(activeXDMIndex);
  }, 650);
};

openDMFromXProfile = function() {
  if (!activeXProfile) return;
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  ensureXDMThreads(s);

  var existingIdx = s.xDMThreads.findIndex(function(item) { return item.handle === activeXProfile.handle; });
  if (existingIdx === -1) {
    s.xDMThreads.unshift({
      name: activeXProfile.name,
      handle: activeXProfile.handle,
      color: activeXProfile.color,
      isCeleb: activeXProfile.isCeleb,
      time: "Agora",
      unread: false,
      messages: [{ from: "them", text: "Oi! Vi que você visitou meu perfil agora... tudo bem? ✨", time: "Agora" }]
    });
    existingIdx = 0;
  }

  document.getElementById('x-profile-view').classList.add('hidden');
  document.getElementById('x-thread-view').classList.add('hidden');
  switchXTab('dm');
  openXDMThread(existingIdx);
};
var xPickerTarget = 'avatar';
var blankNeutralAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23cbd5e1'/><circle cx='50' cy='38' r='18' fill='%23ffffff'/><path d='M20 90 C20 68, 80 68, 80 90' fill='%23ffffff'/></svg>";

function openXInGamePicker(target) {
  xPickerTarget = target;
  document.getElementById('x-picker-title').textContent = (target === 'banner') ? "Escolher Capa (Header)" : "Escolher Foto de Perfil";
  var grid = document.getElementById('x-picker-grid');
  grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:#536471; font-size:12px;">Carregando opções do jogo...</p>';
  document.getElementById('x-ingame-picker').classList.remove('hidden');

  var cat = (target === 'banner') ? 'waifu' : 'husbando';
  var api = "https://" + ["nekos", "best"].join(".") + "/api/v2/" + cat + "?amount=9";

  fetch(api).then(function(r) { return r.json(); }).then(function(d) {
    grid.innerHTML = '';
    var urls = (d && d.results) ? d.results.map(function(x) { return x.url; }) : [];
    themesCatalog.slice(0, 6).forEach(function(item) { urls.push(item.url); });

    urls.forEach(function(u) {
      var img = document.createElement('img');
      img.src = u;
      img.style.cssText = "width:100%; height:92px; object-fit:cover; border-radius:10px; cursor:pointer; border:2px solid #e2e8f0;";
      img.onclick = function() {
        if (xPickerTarget === 'banner') {
          myXCustomData.banner = u;
          document.getElementById('xp-banner').style.background = "url('" + u + "') center/cover";
        } else {
          myXCustomData.avatar = u;
          var topAv = document.getElementById('x-my-avatar');
          if (topAv) topAv.src = u;
          openMyXProfile();
        }
        document.getElementById('x-ingame-picker').classList.add('hidden');
      };
      grid.appendChild(img);
    });
  }).catch(function() {
    grid.innerHTML = '';
    themesCatalog.slice(0, 9).forEach(function(item) {
      var img = document.createElement('img');
      img.src = item.url;
      img.style.cssText = "width:100%; height:92px; object-fit:cover; border-radius:10px; cursor:pointer;";
      img.onclick = function() {
        if (xPickerTarget === 'banner') myXCustomData.banner = item.url;
        else myXCustomData.avatar = item.url;
        openMyXProfile();
        document.getElementById('x-ingame-picker').classList.add('hidden');
      };
      grid.appendChild(img);
    });
  });
}
openMyXProfile = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  if (!s) return;
  var myName = myXCustomData.name || ((s.specialChat && s.specialChat.stageName) ? s.specialChat.stageName : "Você");
  var myHandle = myXCustomData.handle || ("@" + myName.toLowerCase().replace(/[^a-z0-9]/g, ''));
  var myPic = myXCustomData.avatar || blankNeutralAvatar;

  document.getElementById('xp-name').textContent = myName;
  document.getElementById('xp-handle').textContent = myHandle;
  document.getElementById('xp-bio').textContent = myXCustomData.bio || "";
  document.getElementById('xp-verified').style.display = 'none';
  document.getElementById('xp-following-count').textContent = Object.keys(followedXHandles).filter(function(k) { return followedXHandles[k]; }).length || 42;
  document.getElementById('xp-followers-count').textContent = "125k";

  document.getElementById('xp-my-buttons').classList.remove('hidden');
  document.getElementById('xp-other-actions').classList.add('hidden');
  document.getElementById('xp-banner-cam').classList.remove('hidden');
  document.getElementById('xp-banner').style.background = myXCustomData.banner ? "url('" + myXCustomData.banner + "') center/cover" : "#cfd9de";

  document.getElementById('xp-avatar-box').innerHTML =
    '<div onclick="openXInGamePicker(\'avatar\')" style="cursor:pointer; position:relative;" title="Escolher Foto do Jogo">' +
      '<img src="' + myPic + '" style="width:68px; height:68px; border-radius:50%; border:3px solid #ffffff; object-fit:cover; background:#cbd5e1;" />' +
    '</div>';

  document.getElementById('x-profile-view').classList.remove('hidden');
  renderMyXProfilePosts();
};

var origRenderXNeutral = renderXTrends;
renderXTrends = function() {
  origRenderXNeutral();
  var topAv = document.getElementById('x-my-avatar');
  if (topAv) topAv.src = myXCustomData.avatar || blankNeutralAvatar;
};
// === RENDERIZAÇÃO DIRETA DA ABA DE NOTIFICAÇÕES (ALL E @ MENTIONS) ===
function renderXNotificationsNow() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var mFeed = document.getElementById('x-mentions-feed');
  if (!s || !mFeed) return;

  if (!s.xMentions || s.xMentions.length === 0) {
    s.xMentions = [
      { user: "lari 🌙", text: "curtiu e repostou a sua publicação recente 💜✨", time: "2 h", color: "#8b5cf6" },
      { user: "central de fofocas", text: "mencionou você em uma publicação sobre os bastidores 👀🔥", time: "5 h", color: "#ec4899" }
    ];
  }

  mFeed.innerHTML = '';
  s.xMentions.forEach(function(m) {
    var mDiv = document.createElement('div');
    mDiv.style.cssText = "display:flex; gap:10px; padding:12px 14px; border-bottom:1px solid #eff3f4; background:#ffffff; cursor:pointer;";
    mDiv.onclick = function() {
      if (typeof openXUserProfile === 'function') {
        openXUserProfile(m.user, '@' + m.user.toLowerCase().replace(/[^a-z0-9_]/g, ''), m.color || '#8b5cf6', false);
      }
    };
    mDiv.innerHTML =
      '<div style="width:36px; height:36px; border-radius:50%; background:' + (m.color || '#8b5cf6') + '; color:#fff; font-weight:bold; display:flex; align-items:center; justify-content:center; flex-shrink:0;">' + m.user.charAt(0).toUpperCase() + '</div>' +
      '<div style="flex:1;">' +
        '<div style="display:flex; justify-content:space-between;"><strong style="font-size:13px; color:#0f172a;">' + m.user + '</strong><span style="font-size:11px; color:#536471;">' + (m.time || 'Agora') + '</span></div>' +
        '<div style="font-size:11px; color:#536471; margin-bottom:3px;">replied to you</div>' +
        '<p style="font-size:13px; color:#0f172a; line-height:1.35; margin:0;">' + m.text + '</p>' +
      '</div>';
    mFeed.appendChild(mDiv);
  });
}

var origSwitchXNotifFix = switchXTab;
switchXTab = function(tab) {
  origSwitchXNotifFix(tab);
  if (tab === 'notif') {
    renderXNotificationsNow();
  }
};

var origSwitchNotifSubFix = switchXNotifSub;
switchXNotifSub = function(sub, btn) {
  origSwitchNotifSubFix(sub, btn);
  renderXNotificationsNow();
};
// === SINCRONIZA FOTO ESCOLHIDA NOS TWEETS + ABRE O POST AO CLICAR NA MENÇÃO ===
var origOpenPickerSync = openXInGamePicker;
openXInGamePicker = function(target) {
  origOpenPickerSync(target);
  setTimeout(function() {
    var imgs = document.querySelectorAll('#x-picker-grid img');
    imgs.forEach(function(img) {
      var origClick = img.onclick;
      img.onclick = function() {
        var chosenUrl = img.src;
        if (origClick) origClick();
        if (target === 'avatar') {
          var s = stories.find(function(x) { return x.id === currentStoryId; });
          var myName = (typeof myXCustomData !== 'undefined' && myXCustomData.name) ? myXCustomData.name : "Você";
          if (s && s.tweets) {
            s.tweets.forEach(function(t) {
              if (t.author === myName || t.author === "Você") t.avatar = chosenUrl;
            });
          }
          renderXTrends();
        }
      };
    });
  }, 600);
};

// Atualiza os avatares nos tweets existentes e conecta o clique da menção direto ao post
var origRenderXAvatarSync = renderXTrends;
renderXTrends = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var chosenAv = (typeof myXCustomData !== 'undefined' && myXCustomData.avatar) ? myXCustomData.avatar : null;
  var myName = (typeof myXCustomData !== 'undefined' && myXCustomData.name) ? myXCustomData.name : "Você";
  if (s && chosenAv && s.tweets) {
    s.tweets.forEach(function(t) {
      if (t.author === myName || t.author === "Você") t.avatar = chosenAv;
    });
  }
  origRenderXAvatarSync();
};

renderXNotificationsNow = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var mFeed = document.getElementById('x-mentions-feed');
  if (!s || !mFeed) return;

  mFeed.innerHTML = '';
  (s.xMentions || []).forEach(function(m) {
    var mDiv = document.createElement('div');
    mDiv.style.cssText = "display:flex; gap:10px; padding:12px 14px; border-bottom:1px solid #eff3f4; background:#ffffff; cursor:pointer;";
    mDiv.onclick = function() {
      // Encontra o post mais recente seu (ou o primeiro post) e abre direto na thread de comentários
      var myName = (typeof myXCustomData !== 'undefined' && myXCustomData.name) ? myXCustomData.name : "Você";
      var targetIdx = s.tweets.findIndex(function(t) { return t.author === myName || t.author === "Você"; });
      if (targetIdx === -1) targetIdx = 0;

      var targetTweet = s.tweets[targetIdx];
      if (targetTweet) {
        if (!targetTweet.replies) targetTweet.replies = [];
        // Garante que o comentário exato dessa menção apareça no topo da thread
        var alreadyIn = targetTweet.replies.some(function(r) { return r.text === m.text; });
        if (!alreadyIn) {
          targetTweet.replies.unshift({
            user: m.user,
            handle: '@' + m.user.toLowerCase().replace(/[^a-z0-9_]/g, ''),
            color: m.color || '#8b5cf6',
            text: m.text,
            time: m.time || 'Agora',
            likes: 85,
            retweets: 12,
            views: '540',
            liked: false,
            retweeted: false
          });
        }
        openXThread(targetIdx);
      }
    };

    mDiv.innerHTML =
      '<div style="width:36px; height:36px; border-radius:50%; background:' + (m.color || '#8b5cf6') + '; color:#fff; font-weight:bold; display:flex; align-items:center; justify-content:center; flex-shrink:0;">' + m.user.charAt(0).toUpperCase() + '</div>' +
      '<div style="flex:1;">' +
        '<div style="display:flex; justify-content:space-between;"><strong style="font-size:13px; color:#0f172a;">' + m.user + '</strong><span style="font-size:11px; color:#536471;">' + (m.time || 'Agora') + '</span></div>' +
        '<div style="font-size:11px; color:#536471; margin-bottom:3px;">replied to you</div>' +
        '<p style="font-size:13px; color:#0f172a; line-height:1.35; margin:0;">' + m.text + '</p>' +
      '</div>';
    mFeed.appendChild(mDiv);
  });
};
// === 1. CORRIGE FOTO NA TELA DE POSTAR + 2. ABRE COMENTÁRIO INDIVIDUAL EM FOCO (IGUAL IMAGEM 2) ===
openXComposeModal = function() {
  var s = stories.find(function(x) { return x.id === currentStoryId; });
  var myPic = (typeof myXCustomData !== 'undefined' && myXCustomData.avatar) ? myXCustomData.avatar : blankNeutralAvatar;
  var compAv = document.getElementById('x-compose-avatar');
  if (compAv) compAv.src = myPic;
  document.getElementById('x-char-count').textContent = '0/280';
  document.getElementById('x-compose-modal').classList.remove('hidden');
  setTimeout(function() { document.getElementById('new-tweet-text').focus(); }, 100);
};

function openFocusedCommentView(user, handle, color, text, timeStr, viewsStr) {
  var box = document.getElementById('x-thread-scroll');
  var view = document.getElementById('x-thread-view');
  if (!box || !view) return;

  var safeUser = user.replace(/'/g, "");
  var safeHandle = handle || ('@' + safeUser.toLowerCase().replace(/[^a-z0-9_]/g, ''));
  var isFollowing = (typeof followedXHandles !== 'undefined' && followedXHandles[safeHandle]);

  box.innerHTML =
    '<div style="padding:14px 16px; border-bottom:1px solid #eff3f4;">' +
      '<div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">' +
        '<div onclick="openXUserProfile(\'' + safeUser + '\', \'' + safeHandle + '\', \'' + (color || '#8b5cf6') + '\', false)" style="display:flex; align-items:center; gap:10px; cursor:pointer;">' +
          '<div style="width:42px; height:42px; border-radius:50%; background:' + (color || '#8b5cf6') + '; color:#fff; font-weight:bold; font-size:16px; display:flex; align-items:center; justify-content:center;">' + user.charAt(0).toUpperCase() + '</div>' +
          '<div><strong style="font-size:14.5px; display:block; color:#0f172a;">' + user + '</strong><span style="font-size:12.5px; color:#536471;">' + safeHandle + '</span></div>' +
        '</div>' +
        '<button onclick="followedXHandles[\'' + safeHandle + '\']=!followedXHandles[\'' + safeHandle + '\']; this.textContent=followedXHandles[\'' + safeHandle + '\']?\'Following\':\'Follow\'; this.style.background=followedXHandles[\'' + safeHandle + '\']?\'#fff\':\'#0f172a\'; this.style.color=followedXHandles[\'' + safeHandle + '\']?\'#0f172a\':\'#fff\'; this.style.border=followedXHandles[\'' + safeHandle + '\']?\'1px solid #cfd9de\':\'none\';" style="padding:6px 16px; border-radius:20px; font-weight:700; font-size:12.5px; cursor:pointer; background:' + (isFollowing ? '#ffffff' : '#0f172a') + '; color:' + (isFollowing ? '#0f172a' : '#ffffff') + '; border:' + (isFollowing ? '1px solid #cfd9de' : 'none') + ';">' + (isFollowing ? 'Following' : 'Follow') + '</button>' +
      '</div>' +
      '<p style="font-size:15.5px; line-height:1.45; color:#0f172a; margin:0 0 14px;">' + text + '</p>' +
      '<div style="font-size:12px; color:#536471; padding-bottom:12px; border-bottom:1px solid #eff3f4;">' + (timeStr || '01:16') + ' · 02/01/27 · <strong style="color:#0f172a;">' + (viewsStr || '216') + '</strong> Views</div>' +
      '<div style="display:flex; justify-content:space-around; padding-top:10px; color:#536471; font-size:15px;">' +
        '<span onclick="document.getElementById(\'x-thread-reply-input\').focus()" style="cursor:pointer;">💬</span>' +
        '<span onclick="this.style.color=\'#00ba7c\'" style="cursor:pointer;">🔁</span>' +
        '<span onclick="this.textContent=this.textContent===\'♡\'?\'❤️\':\'♡\'" style="cursor:pointer;">♡</span>' +
        '<span onclick="this.style.color=\'#1d9bf0\'" style="cursor:pointer;">🔖</span>' +
        '<span style="cursor:pointer;">📤</span>' +
      '</div>' +
    '</div>' +
    '<div id="focused-sub-replies" style="padding:36px 16px; text-align:center; color:#536471; font-size:13.5px;">Nenhuma resposta ainda</div>';

  // Faz a barra inferior "Poste sua resposta" responder direto a esse comentário focado
  var replyBtn = document.querySelector('#x-thread-view button[onclick="sendXThreadReply()"]');
  if (replyBtn) {
    replyBtn.onclick = function() {
      var inp = document.getElementById('x-thread-reply-input');
      var val = inp.value.trim();
      if (!val) return;
      inp.value = '';
      var subBox = document.getElementById('focused-sub-replies');
      if (subBox.textContent === 'Nenhuma resposta ainda') {
        subBox.innerHTML = '';
        subBox.style.textAlign = 'left';
        subBox.style.padding = '0';
      }
      var s = stories.find(function(x) { return x.id === currentStoryId; });
      var myName = (typeof myXCustomData !== 'undefined' && myXCustomData.name) ? myXCustomData.name : "Você";
      var myPic = (typeof myXCustomData !== 'undefined' && myXCustomData.avatar) ? myXCustomData.avatar : blankNeutralAvatar;
      subBox.innerHTML +=
        '<div style="display:flex; gap:10px; padding:12px 16px; border-bottom:1px solid #eff3f4;">' +
          '<img src="' + myPic + '" style="width:36px; height:36px; border-radius:50%; object-fit:cover;" />' +
          '<div><strong style="font-size:13px; color:#0f172a;">' + myName + '</strong> <span style="color:#536471; font-size:12px;">Agora</span><p style="font-size:13.5px; margin:4px 0 0; color:#0f172a;">' + val + '</p></div>' +
        '</div>';
    };
  }

  view.classList.remove('hidden');
}

// Abre qualquer comentário em foco ao clicar nele (tanto na aba @ Mentions quanto dentro dos posts)
document.addEventListener('click', function(e) {
  // 1. Clique em item da aba @ Mentions
  var mentionItem = e.target.closest('#x-mentions-feed > div');
  if (mentionItem) {
    e.stopPropagation();
    var s = stories.find(function(x) { return x.id === currentStoryId; });
    var idx = Array.from(document.getElementById('x-mentions-feed').children).indexOf(mentionItem);
    var m = s && s.xMentions && s.xMentions[idx];
    if (m) {
      openFocusedCommentView(m.user, '@' + m.user.toLowerCase().replace(/[^a-z0-9_]/g, ''), m.color, m.text, '01:16', '216');
    }
    return;
  }

  // 2. Clique no texto de qualquer comentário dentro da thread aberta
  var replyBlock = e.target.closest('#x-thread-scroll > div');
  if (replyBlock && e.target.tagName === 'P') {
    var allBlocks = Array.from(document.getElementById('x-thread-scroll').children);
    var bIdx = allBlocks.indexOf(replyBlock);
    if (bIdx > 0) {
      e.stopPropagation();
      var s2 = stories.find(function(x) { return x.id === currentStoryId; });
      var t2 = s2 && s2.tweets[activeXTweetIndex];
      var r = t2 && t2.replies && t2.replies[bIdx - 1];
      if (r) {
        openFocusedCommentView(r.user, r.handle, r.color, r.text, '01:16', r.views || '216');
      }
    }
  }
}, true);
