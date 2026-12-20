const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

const modal = document.getElementById('videoModal');
const player = document.getElementById('modalVideo');
const modalTitle = document.getElementById('modalTitle');
function closeVideo() {
  player.pause();
  player.removeAttribute('src');
  player.load();
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}
document.querySelectorAll('.video-thumb').forEach(button => {
  button.addEventListener('click', () => {
    modalTitle.textContent = button.dataset.title;
    player.src = button.dataset.video;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    player.play().catch(() => {});
  });
});
document.getElementById('closeModal').addEventListener('click', closeVideo);
modal.addEventListener('click', event => { if (event.target === modal) closeVideo(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeVideo(); });

const search = document.getElementById('siteSearch');
const cards = [...document.querySelectorAll('.video-card')];
const empty = document.getElementById('searchEmpty');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach(card => {
    const match = card.dataset.title.toLowerCase().includes(query);
    card.hidden = !match;
    if (match) shown++;
  });
  empty.hidden = shown !== 0;
});

document.getElementById('subscribeForm').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('subscriberEmail').value.trim();
  document.getElementById('subscribeFeedback').textContent =
    `Thanks! ${email} is ready to be added when a mailing-list service is connected.`;
  event.target.reset();
});
