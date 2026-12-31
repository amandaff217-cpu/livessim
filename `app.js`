let currentStoryId = null;
let currentScreen = 'screen-hub';
let activeContact = null;
let currentFilter = 'all';
let currentSearch = '';
let isXDMOpen = false;

const universes = [
  {
    category: "idol",
    romanceType: "hetero",
    badge: "Hétero ❤️ • Idol",
    themeClass: "theme-idol",
    specialAppLabel: "StarBubble",
    specialAppTitle: "StarBubble Oficial 🫧",
    cover: "assets/capa_idol.jpg",
    widget: "assets/selfie_idol.jpg",
    titles: ["Bastidores da Fama", "Flagra no Estúdio B", "Turnê Mundial Proibida", "O Colar da Lua", "Escândalo no MAMA"],
    partners: [
      { name: "Vesper ❤️", role: "Vocalista Principal • Grupo VANTA" },
      { name: "Haruto", role: "Dançarino Líder • Eclipse" }
    ],
    opening: "O Star Shot acabou de soltar nossa foto juntos. Você quer que eu assuma nosso namoro agora?"
  },
  {
    category: "fan",
    romanceType: "hetero",
    badge: "Hétero ❤️ • Fã de Idol",
    themeClass: "theme-fan",
    specialAppLabel: "StarBubble",
    specialAppTitle: "StarBubble VIP 🫧",
    cover: "assets/capa_fa.jpg",
    widget: "assets/vesper_show.jpg",
    titles: ["Notificação do Bias", "Fila 1 do Fansign", "A Carta que Ele Leu", "Encontro em Hongdae", "Além da Tela"],
    partners: [
      { name: "Vesper 🫧", role: "Seu Bias • Ídolo Global" },
      { name: "Kaien", role: "Maknae de Ouro • Idol" }
    ],
    opening: "Não conta pra ninguém que consegui seu contato... desde que li sua carta no fansign não paro de pensar em você."
  },
  {
    category: "mafia",
    romanceType: "hetero",
    badge: "Hétero ❤️ • Máfia",
    themeClass: "theme-mafia",
    specialAppLabel: "BlackLine",
    specialAppTitle: "BlackLine Criptografado 🔒",
    cover: "assets/capa_mafia.jpg",
    widget: "assets/capa_mafia.jpg",
    titles: ["A Obsessão do Chefão", "Rainha da Cosa Nostra", "Noites em Milão", "O Pacto da Máfia", "Coração Blindado"],
    partners: [
      { name: "Lorenzo Moretti", role: "Don da Família Moretti" },
      { name: "Dante Valenti", role: "Subchefe & Guarda-Costas" }
    ],
    opening: "Pra te ter, eu não recuo de nada. O pior: eu chamo isso de amor. Entre no carro agora."
  },
  {
    category: "sobrenatural",
    romanceType: "hetero",
    badge: "Hétero ❤️ • Vampiro & Demônio",
    themeClass: "theme-sobrenatural",
    specialAppLabel: "Grimório",
    specialAppTitle: "Grimório Noturno 🩸",
    cover: "assets/capa_vampiro.jpg",
    widget: "assets/capa_vampiro.jpg",
    titles: ["Entre Sangue e Chamas", "Mordida da Meia-Noite", "Lua de Sangue", "O Vampiro Ancestral", "Beijo Imortal"],
    partners: [
      { name: "Damian Nocturne 🩸", role: "Vampiro Original • 800 anos" },
      { name: "Azazel 🔥", role: "Príncipe Demônio do Submundo" }
    ],
    opening: "O cheiro do seu sangue atraiu todo o submundo esta noite. Deixe eu proteger você antes da meia-noite."
  },
  {
    category: "idol",
    romanceType: "bl",
    badge: "BL 💙 • Idol & Fã",
    themeClass: "theme-fan",
    specialAppLabel: "StarBubble",
    specialAppTitle: "StarBubble BL 💙",
    cover: "assets/capa_idol.jpg",
    widget: "assets/vesper_show.jpg",
    titles: ["Dois Idols, Um Segredo (BL)", "Dueto Proibido no Palco (BL)", "O Vocalista e o Fã Nº 1 (BL)", "Dormitório Secreto em Seul (BL)", "Olhares na Premiação (BL)"],
    partners: [
      { name: "Min-jae 💙", role: "Líder do Grupo • Seu Parceiro" },
      { name: "Taehyun 💙", role: "Vocalista & Compositor" }
    ],
    opening: "Quando as câmeras desligam, você é o único que eu quero por perto. Não quero mais esconder o que temos."
  },
  {
    category: "mafia",
    romanceType: "bl",
    badge: "BL 💙 • Máfia",
    themeClass: "theme-mafia",
    specialAppLabel: "BlackLine",
    specialAppTitle: "BlackLine Privado 🔒",
    cover: "assets/capa_mafia.jpg",
    widget: "assets/capa_mafia.jpg",
    titles: ["O Don e seu Guarda-Costas (BL)", "Herdeiros Rivais (BL)", "Lealdade e Desejo em Roma (BL)", "O Subchefe Implacável (BL)"],
    partners: [
      { name: "Alessandro Conti 💙", role: "Chefe da Família Conti" },
      { name: "Viktor Volkov 💙", role: "Líder da Bratva" }
    ],
    opening: "Eu comando a cidade inteira, mas bastou um olhar seu para me deixar sem defesa. Fique comigo esta noite."
  },
  {
    category: "sobrenatural",
    romanceType: "bl",
    badge: "BL 💙 • Vampiro & Demônio",
    themeClass: "theme-sobrenatural",
    specialAppLabel: "Grimório",
    specialAppTitle: "Grimório Sombrio 🩸",
    cover: "assets/capa_vampiro.jpg",
    widget: "assets/capa_vampiro.jpg",
    titles: ["O Vampiro e o Caçador (BL)", "Pacto com o Príncipe Demônio (BL)", "Eternidade Sob a Lua (BL)", "Chamas do Submundo (BL)"],
    partners: [
      { name: "Lucien Vlad 🩸", role: "Lorde dos Vampiros" },
      { name: "Malakor 🔥", role: "Demônio das Sombras" }
    ],
    opening: "Eu atravessei séculos na escuridão até encontrar você. Não tente fugir do nosso destino agora."
  },
  {
    category: "idol",
    romanceType: "gl",
    badge: "GL 💖 • Idol & Fã",
    themeClass: "theme-romance",
    specialAppLabel: "StarBubble",
    specialAppTitle: "StarBubble GL 💖",
    cover: "assets/selfie_idol.jpg",
    widget: "assets/selfie_idol.jpg",
    titles: ["A Vocalista e a Bailarina (GL)", "Minha Bias Me Notou (GL)", "Segredo nos Camarins (GL)", "Entre Flashes e Beijos (GL)", "Amor no Comeback (GL)"],
    partners: [
      { name: "Sora 💖", role: "Main Dancer • Seu Amor Secreto" },
      { name: "Yuna 💖", role: "Visual & Líder do Grupo" }
    ],
    opening: "Todo mundo acha que somos apenas colegas de grupo, mas meu coração dispara toda vez que você segura minha mão."
  },
  {
    category: "mafia",
    romanceType: "gl",
    badge: "GL 💖 • Máfia",
    themeClass: "theme-mafia",
    specialAppLabel: "BlackLine",
    specialAppTitle: "BlackLine VIP 🔒",
    cover: "assets/capa_mafia.jpg",
    widget: "assets/capa_mafia.jpg",
    titles: ["A Rainha da Máfia e a Espiã (GL)", "A Herdeira de Milão (GL)", "Perigo e Sedução (GL)", "Imperatrizes da Noite (GL)"],
    partners: [
      { name: "Valentina Moretti 💖", role: "Chefe Suprema da Família" },
      { name: "Chiara Rossi 💖", role: "Atiradora & Estrategista" }
    ],
    opening: "Você entrou na minha mansão para me trair, mas agora eu não vou deixar você sair da minha vida."
  },
  {
    category: "sobrenatural",
    romanceType: "gl",
    badge: "GL 💖 • Vampira & Demônia",
    themeClass: "theme-sobrenatural",
    specialAppLabel: "Grimório",
    specialAppTitle: "Grimório Carmesim 🩸",
    cover: "assets/capa_vampiro.jpg",
    widget: "assets/capa_vampiro.jpg",
    titles: ["A Vampira e a Bruxa (GL)", "Beijo da Condessa (GL)", "Pacto da Demônia (GL)", "Sangue & Rosas Negras (GL)"],
    partners: [
      { name: "Carmilla 🩸", role: "Condessa Vampira Ancestral" },
      { name: "Lilith 🔥", role: "Rainha Demônia" }
    ],
    opening: "Uma única mordida minha e você será minha para toda a eternidade. Você aceita?"
  }
];

let stories = [];
let storyIdCounter = 1;

function buildStoryObject(u, title, partner, secondPartner) {
  const id = `story_${storyIdCounter++}`;
  return {
    id,
    category: u.category,
    romanceType: u.romanceType,
    badge: u.badge,
    title,
    desc: `Com ${partner.name} (${partner.role}). Viva esse romance e decida seu final.`,
    cover: u.cover,
    themeClass: u.themeClass,
    time: "21:20",
    date: "modo romance • interativo",
    specialAppLabel: u.specialAppLabel,
    specialAppTitle: u.specialAppTitle,
    widgetPhoto: u.widget,
    notifications: [
      { app: "WhatsChat", target: "main", title: partner.name, text: u.opening, time: "Agora" },
      { app: u.specialAppLabel, target: null, title: u.specialAppTitle, text: "Nova mensagem privada desbloqueada!", time: "2 min" }
    ],
    chats: {
      main: {
        name: partner.name,
        role: partner.role,
        avatar: u.cover,
        affinity: 65,
        messages: [{ sender: "received", text: u.opening }],
        options: [
          { text: "Eu quero ficar com você, não importa o que digam ❤️", love: +15, reply: "Você não faz ideia do quanto eu esperei para ouvir isso." },
          { text: "Isso é perigoso demais para nós dois...", love: -5, reply: "Eu enfrento qualquer perigo se você estiver ao meu lado." }
        ]
      },
      second: {
        name: secondPartner.name,
        role: secondPartner.role,
        avatar: u.widget,
        affinity: 45,
        messages: [{ sender: "received", text: `Não confie totalmente em ${partner.name}. Eu posso te dar tudo o que você merece.` }],
        options: [
          { text: "O que você está me propondo? 👀", love: +15, reply: "Encontre-me hoje à meia-noite e eu provo." },
          { text: "Meu coração já tem dono.", love: -5, reply: "Veremos até quando você resiste a mim." }
        ]
      }
    },
    specialChat: {
      messages: [{ sender: "received", text: `[${u.specialAppLabel}]: Canal direto aberto com ${partner.name}.` }],
      options: [{ text: `Declarar meu amor por ${partner.name} ❤️`, love: +20, reply: `❤️ Afinidade máxima! Vocês agora estão oficialmente juntos.` }]
    },
    xdms: [
      { sender: "received", text: `Oi... vi seu perfil por aqui. Podemos conversar em segredo?` }
    ],
    tweets: [
      {
        id: 1,
        user: "Fofocas & Trending",
        handle: "@trend_buzz",
        text: `URGENTE: Fontes confirmam clima intenso entre você e ${partner.name} em "${title}"! 👀🔥`,
        likes: 4200,
        retweets: 980,
        liked: false,
        retweeted: false,
        replies: ["@moonchild: EU SABIA!! Shippo muito ❤️"]
      }
    ],
    instaPosts: [
      {
        id: 1,
        user: partner.name,
        photo: u.cover,
        likes: 19400,
        liked: false,
        caption: `${title} 🖤✨`,
        comments: ["Perfeitos demais!!", "Ninguém separa vocês dois ❤️"]
      }
    ],
gallery: [{ label: "Memória 1", src: u.cover }, { label: "Memória 2", src: u.widget }],
mail: <strong>Mensagem Confidencial</strong><p>Assunto: ${title} — Seu destino está ligado a ${partner.name}.</p>,
notes: <strong>Segredo:</strong><p>Converse no WhatsChat, mande DMs no XTrends e poste fotos para aumentar sua afinidade romântica.</p>
};
}
universes.forEach(u => {
  u.titles.forEach((t, i) => {
    const p1 = u.partners[i % u.partners.length];
    const p2 = u.partners[(i + 1) % u.partners.length];
    stories.push(buildStoryObject(u, t, p1, p2));
  });
});

const adjs = ["Proibido", "Eterno", "Secreto", "Sombrio", "Ardente", "Perigoso", "Inesquecível", "Noturno"];
const nouns = ["Desejo", "Pacto", "Encontro", "Destino", "Segredo", "Beijo", "Império", "Juramento"];

function generateInfiniteStory() {
  const pool = currentFilter === 'all'
    ? universes
    : universes.filter(u => u.category === currentFilter || u.romanceType === currentFilter);
  const u = pool[Math.floor(Math.random() * pool.length)];
  const p1 = u.partners[Math.floor(Math.random() * u.partners.length)];
  const p2 = u.partners[(u.partners.indexOf(p1) + 1) % u.partners.length];
  const randomTitle = `${nouns[Math.floor(Math.random() * nouns.length)]} ${adjs[Math.floor(Math.random() * adjs.length)]} #${storyIdCounter}`;
  const newStory = buildStoryObject(u, randomTitle, p1, p2);
  stories.unshift(newStory);
  renderHub();
  startStory(newStory.id);
}

function openCreatorModal() { document.getElementById('creator-modal').classList.remove('hidden'); }
function closeCreatorModal() { document.getElementById('creator-modal').classList.add('hidden'); }

function saveCustomStory() {
  const title = document.getElementById('custom-title').value.trim() || "Minha História Secreta";
  const rType = document.getElementById('custom-romance-type').value;
  const partnerName = document.getElementById('custom-partner').value.trim() || "Vesper ❤️";
  const partnerRole = document.getElementById('custom-role').value.trim() || "Meu Amor";
  const themeClass = document.getElementById('custom-theme').value;
  const msg = document.getElementById('custom-msg').value.trim() || "Estava esperando você aparecer...";

  const baseU = universes.find(x => x.themeClass === themeClass) || universes[0];
  const customU = {
    ...baseU,
    romanceType: rType,
    badge: `${rType.toUpperCase()} • Personalizada`,
    opening: msg
  };
  const newStory = buildStoryObject(customU, title, { name: partnerName, role: partnerRole }, baseU.partners[1]);
  stories.unshift(newStory);
  closeCreatorModal();
  renderHub();
  startStory(newStory.id);
}

function renderHub() {
  const grid = document.getElementById('stories-grid');
  grid.innerHTML = '';
  stories.filter(s => {
    const matchCat = currentFilter === 'all' || s.category === currentFilter || s.romanceType === currentFilter;
    const matchText = s.title.toLowerCase().includes(currentSearch) || s.desc.toLowerCase().includes(currentSearch) || s.badge.toLowerCase().includes(currentSearch);
    return matchCat && matchText;
  }).forEach(s => {
    const card = document.createElement('div');
    card.className = 'story-card';
    card.innerHTML = `
      <img src="${s.cover}" alt="${s.title}" onerror="this.style.background='#27272a'" />
      <div class="story-overlay">
        <span class="badge-cat">${s.badge}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
    `;
    card.onclick = () => startStory(s.id);
    grid.appendChild(card);
  });
}

function filterStories(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderHub();
}

function searchStories(val) {
  currentSearch = val.toLowerCase().trim();
  renderHub();
}

function getRelationshipLabel(score) {
  if (score >= 90) return "Almas Gêmeas / Namorados 💍";
  if (score >= 75) return "Apaixonados ❤️";
  if (score >= 55) return "Flerte Intenso 💕";
  return "Tensão / Rivais ⚡";
}

function updateGlobalAffinity() {
  const s = stories.find(item => item.id === currentStoryId);
  const chars = Object.values(s.chats);
  const maxLove = Math.max(...chars.map(c => c.affinity));
  document.getElementById('home-status-rel').textContent = `❤️ Afeto: ${maxLove}%`;
  if (activeContact && s.chats[activeContact]) {
    document.getElementById('chat-affinity').textContent = `❤️ ${s.chats[activeContact].affinity}%`;
  }
}

function startStory(storyId) {
  currentStoryId = storyId;
  const s = stories.find(item => item.id === storyId);
  document.getElementById('phone-container').className = s.themeClass;
  document.getElementById('status-time').textContent = s.time;
  document.getElementById('lock-clock').textContent = s.time;
  document.getElementById('lock-date').textContent = s.date;
  document.getElementById('lock-subtitle').textContent = s.badge;
  document.getElementById('home-widget-photo').src = s.widgetPhoto;
  document.getElementById('name-app-2').textContent = s.specialAppLabel;
  document.getElementById('special-app-title').textContent = s.specialAppTitle;

  updateGlobalAffinity();

  const notifContainer = document.getElementById('lock-notifications');
  notifContainer.innerHTML = '';
  s.notifications.forEach(n => {
    const div = document.createElement('div');
    div.className = 'notif-card';
    div.innerHTML = `<div class="notif-header"><span>${n.app}</span><span>${n.time}</span></div><strong>${n.title}</strong><p>${n.text}</p>`;
    div.onclick = () => n.app === 'WhatsChat' ? openApp('whatschat', n.target) : openApp('special');
    notifContainer.appendChild(div);
  });

  renderChatList();
  renderSpecialChat();
  renderXTrends();
  renderXDM();
  renderInstasnap();
  renderGallery();
  document.getElementById('mail-content').innerHTML = `<div class="card-box">${s.mail}</div>`;
  document.getElementById('notes-content').innerHTML = `<div class="card-box">${s.notes}</div>`;

  showScreen('screen-lock');
}

function renderChatList() {
  const s = stories.find(item => item.id === currentStoryId);
  const chatList = document.getElementById('chat-list');
  chatList.innerHTML = '';
  Object.keys(s.chats).forEach(key => {
    const c = s.chats[key];
    const item = document.createElement('div');
    item.className = 'chat-item';
    item.innerHTML = `
      <img src="${c.avatar}" class="avatar" onerror="this.style.background='#334155'" />
      <div class="chat-info">
        <div class="chat-top"><strong>${c.name}</strong><span>${s.time}</span></div>
        <p>${c.messages[c.messages.length - 1].text}</p>
      </div>
      <span class="unread">❤️ ${c.affinity}%</span>
    `;
    item.onclick = () => openChat(key);
    chatList.appendChild(item);
  });
}

function renderXTrends() {
  const s = stories.find(item => item.id === currentStoryId);
  const feed = document.getElementById('xtrends-feed');
  feed.innerHTML = '';

  s.tweets.forEach(t => {
    const div = document.createElement('article');
    div.className = 'tweet';
    div.innerHTML = `
      <strong>${t.user} <small style="color:#64748b">${t.handle}</small></strong>
      <p>${t.text}</p>
      <div class="tweet-actions">
        <button onclick="toggleReplyBox(${t.id})">💬 ${t.replies.length}</button>
        <button class="${t.retweeted ? 'retweeted' : ''}" onclick="toggleRetweet(${t.id})">🔁 ${t.retweets}</button>
        <button class="${t.liked ? 'liked' : ''}" onclick="toggleLikeTweet(${t.id})">❤️ ${t.likes}</button>
      </div>
      <div class="tweet-replies-list">
        ${t.replies.map(r => `<div>${r}</div>`).join('')}
      </div>
      <div id="reply-box-${t.id}" class="reply-inline hidden">
        <input type="text" id="reply-input-${t.id}" placeholder="Escreva sua resposta..." />
        <button onclick="submitTweetReply(${t.id})">Responder</button>
      </div>
    `;
    feed.appendChild(div);
  });
}

function postNewTweet() {
  const input = document.getElementById('new-tweet-text');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  const s = stories.find(item => item.id === currentStoryId);
  const partnerName = s.chats.main.name;
  const newTweet = {
    id: Date.now(),
    user: "Você",
    handle: "@voce_oficial",
    text,
    likes: 1,
    retweets: 0,
    liked: true,
    retweeted: false,
    replies: []
  };
  s.tweets.unshift(newTweet);
  renderXTrends();

  setTimeout(() => {
    newTweet.likes += 142;
    newTweet.retweets += 38;
    newTweet.replies.push(`<strong>${partnerName}:</strong> Eu li isso... me chama na DM agora 👀❤️`);
    s.chats.main.affinity = Math.min(100, s.chats.main.affinity + 5);
    updateGlobalAffinity();
    renderXTrends();
  }, 1000);
}

function toggleLikeTweet(id) {
  const s = stories.find(item => item.id === currentStoryId);
  const t = s.tweets.find(x => x.id === id);
  t.liked = !t.liked;
  t.likes += t.liked ? 1 : -1;
  renderXTrends();
}

function toggleRetweet(id) {
  const s = stories.find(item => item.id === currentStoryId);
  const t = s.tweets.find(x => x.id === id);
  t.retweeted = !t.retweeted;
  t.retweets += t.retweeted ? 1 : -1;
  renderXTrends();
}

function toggleReplyBox(id) {
  document.getElementById(`reply-box-${id}`).classList.toggle('hidden');
}

function submitTweetReply(id) {
  const input = document.getElementById(`reply-input-${id}`);
  const val = input.value.trim();
  if (!val) return;
  const s = stories.find(item => item.id === currentStoryId);
  const t = s.tweets.find(x => x.id === id);
  t.replies.push(`<strong>Você:</strong> ${val}`);
  renderXTrends();
}

function toggleXTab() {
  isXDMOpen = !isXDMOpen;
  const timeline = document.getElementById('x-timeline-view');
  const dmView = document.getElementById('x-dm-view');
  const btn = document.getElementById('x-dm-toggle');

  if (isXDMOpen) {
    timeline.classList.add('hidden');
    dmView.classList.remove('hidden');
    btn.textContent = "📰 Feed";
  } else {
    dmView.classList.add('hidden');
    timeline.classList.remove('hidden');
    btn.textContent = "✉️ DMs";
  }
}

function renderXDM() {
  const s = stories.find(item => item.id === currentStoryId);
  const box = document.getElementById('x-dm-messages');
  box.innerHTML = '';
  s.xdms.forEach(m => {
  ${chat.affinity}%;
document.getElementById('chat-list').classList.add('hidden');
document.getElementById('chat-room').classList.remove('hidden');
renderChatMessages();
}
function renderChatMessages() {
const s = stories.find(item => item.id === currentStoryId);
const chat = s.chats[activeContact];
const box = document.getElementById('messages-box');
const replies = document.getElementById('quick-replies');
box.innerHTML = '';
chat.messages.forEach(m => {
const div = document.createElement('div');
div.className = msg ${m.sender};
div.textContent = m.text;
box.appendChild(div);
});
replies.innerHTML = '';
chat.options.forEach(opt => {
const btn = document.createElement('button');
btn.textContent = opt.text;
btn.onclick = () => sendChatMessage(opt.text, opt.love, opt.reply);
replies.appendChild(btn);
});
box.scrollTop = box.scrollHeight;
}
function sendUserMessage() {
const input = document.getElementById('user-msg-input');
if (!input.value.trim()) return;
const txt = input.value.trim();
input.value = '';
sendChatMessage(txt, +8, "Você sempre sabe exatamente o que dizer para mexer comigo... ❤️");
}
function sendChatMessage(text, loveDelta = 0, customReply = null) {
const s = stories.find(item => item.id === currentStoryId);
const chat = s.chats[activeContact];
chat.messages.push({ sender: 'sent', text });
chat.affinity = Math.max(0, Math.min(100, chat.affinity + loveDelta));
updateGlobalAffinity();
renderChatMessages();
setTimeout(() => {
chat.messages.push({ sender: 'received', text: customReply || "Estou pensando em você agora." });
renderChatMessages();
}, 650);
}
function renderSpecialChat() {
const s = stories.find(item => item.id === currentStoryId);
const sp = s.specialChat;
const box = document.getElementById('bubble-messages');
const replies = document.getElementById('bubble-replies');
box.innerHTML = '';
sp.messages.forEach(m => {
const div = document.createElement('div');
div.className = msg ${m.sender};
div.textContent = m.text;
box.appendChild(div);
});
replies.innerHTML = '';
sp.options.forEach(opt => {
const btn = document.createElement('button');
btn.textContent = opt.text;
btn.onclick = () => sendBubbleText(opt.text, opt.love, opt.reply);
replies.appendChild(btn);
});
box.scrollTop = box.scrollHeight;
}
function sendBubbleMessage() {
const input = document.getElementById('bubble-input');
if (!input.value.trim()) return;
const txt = input.value.trim();
input.value = '';
sendBubbleText(txt, +5, "Recebi sua mensagem secreta ❤️");
}
function sendBubbleText(text, loveDelta = 0, customReply = null) {
const s = stories.find(item => item.id === currentStoryId);
s.specialChat.messages.push({ sender: 'sent', text });
s.chats.main.affinity = Math.min(100, s.chats.main.affinity + loveDelta);
updateGlobalAffinity();
renderSpecialChat();
setTimeout(() => {
s.specialChat.messages.push({ sender: 'received', text: customReply });
renderSpecialChat();
}, 650);
}
renderHub();
