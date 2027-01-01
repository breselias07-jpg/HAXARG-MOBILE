const matches = [
  { mode: '3v3', title: 'La Banda del Potrero', city: 'Buenos Aires', players: '4/6', creator: 'tomi10', level: 'Todos los niveles', live: true },
  { mode: '4v4', title: 'Copa de los Barrios', city: 'Córdoba', players: '6/8', creator: 'matu.ar', level: 'Intermedio', live: true },
  { mode: '3v3', title: 'Tranqui y con amigos', city: 'Rosario', players: '3/6', creator: 'LaPulga', level: 'Principiantes', live: false },
  { mode: '4v4', title: 'Noche de clásico', city: 'Mendoza', players: '5/8', creator: 'FedeCuyo', level: 'Avanzado', live: true },
];

const matchList = document.querySelector('#match-list');
const toast = document.querySelector('.toast');
let toastTimer;
let activeFilter = 'Todos';

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderMatches() {
  const visible = matches.filter((match) => {
    if (activeFilter === 'Todos') return true;
    if (activeFilter === 'Principiantes') return match.level === activeFilter;
    return match.mode === activeFilter;
  });

  matchList.innerHTML = visible.map((match) => `
    <article class="match-card">
      <div class="match-main">
        <div class="match-topline"><span class="mode-tag">${match.mode}</span><span class="room-label">${match.city} · ${match.level}</span></div>
        <h3>${match.title}</h3>
        <div class="match-meta"><span class="${match.live ? 'live-dot' : ''}"></span><b>${match.players}</b> jugadores <span>·</span> ${match.creator}</div>
      </div>
      <button class="join-button" data-room="${match.title}">Unirme</button>
    </article>
  `).join('');
}

document.querySelector('.filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter-chip').forEach((chip) => chip.classList.toggle('active', chip === button));
  renderMatches();
});

document.querySelector('#match-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-room]');
  if (button) showToast(`Conectando con ${button.dataset.room}…`);
});

document.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  const messages = {
    'find-match': 'Buscando los mejores partidos para vos…',
    'all-matches': 'Mostrando todos los partidos disponibles.',
    'create-room': '¡Muy pronto vas a poder crear tu propia sala!',
    ranking: 'El ranking completo llega muy pronto.',
  };
  if (action === 'find-match') document.querySelector('#partidos').scrollIntoView({ behavior: 'smooth' });
  showToast(messages[action]);
});

document.querySelector('.notification-button').addEventListener('click', () => showToast('No tenés notificaciones nuevas.'));
document.querySelector('.avatar').addEventListener('click', () => showToast('Tu perfil estará disponible muy pronto.'));
document.querySelectorAll('.nav-item').forEach((item) => item.addEventListener('click', () => {
  document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.toggle('selected', nav === item));
  if (item.dataset.nav === 'perfil') {
    showToast('Tu perfil estará disponible muy pronto.');
    document.querySelector('[data-nav="inicio"]').classList.add('selected');
    item.classList.remove('selected');
  }
}));

renderMatches();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch((error) => {
    console.error('No se pudo activar el modo sin conexión:', error);
  }));
}
