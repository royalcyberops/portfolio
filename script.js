const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
const modal = document.querySelector('#project-modal');
const title = document.querySelector('#modal-title');
const tag = document.querySelector('#modal-tag');
const detail = document.querySelector('#modal-detail');

filters.forEach((filter) => filter.setAttribute('aria-pressed', filter.classList.contains('active')));
filters.forEach((filter) => filter.addEventListener('click', () => {
  filters.forEach((item) => item.classList.remove('active'));
  filter.classList.add('active');
  filters.forEach((item) => item.setAttribute('aria-pressed', item === filter));
  projects.forEach((project) => project.classList.toggle('hidden', filter.dataset.filter !== 'all' && !project.dataset.category.includes(filter.dataset.filter)));
}));

function showProject(project) {
  title.textContent = project.dataset.title;
  tag.textContent = project.dataset.tag;
  detail.textContent = project.dataset.detail;
  modal.showModal();
}
projects.forEach((project) => {
  project.addEventListener('click', () => showProject(project));
});
document.querySelector('.close').addEventListener('click', () => modal.close());
document.querySelector('.nav-toggle').addEventListener('click', (event) => { const nav = document.querySelector('#nav-links'); const opened = nav.classList.toggle('open'); event.currentTarget.setAttribute('aria-expanded', opened); });
document.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => { document.querySelector('#nav-links').classList.remove('open'); document.querySelector('.nav-toggle').setAttribute('aria-expanded', 'false'); }));

const scan = document.querySelector('.scan');
const scanControl = scan.querySelector('.scan-control');
const ridge = scan.querySelector('.ridge');
const scanStatus = scan.querySelector('#scan-status');
const landmarks = [[42, 32], [61, 53], [46, 72]];
let landmarkIndex = 0;

function highlightRidge() {
  const [x, y] = landmarks[landmarkIndex];
  ridge.style.left = x + '%';
  ridge.style.top = y + '%';
  scanStatus.textContent = 'Mark ridge ' + (landmarkIndex + 1) + ' of ' + landmarks.length;
  ridge.hidden = false;
  ridge.focus({ preventScroll: true });
}

scanControl.addEventListener('click', () => {
  if (!ridge.hidden) {
    ridge.hidden = true;
    scanStatus.textContent = 'Fingerprint lab';
    scanControl.textContent = 'Find the ridges →';
    return;
  }
  landmarkIndex = 0;
  scanControl.textContent = 'End round';
  highlightRidge();
});

ridge.addEventListener('click', () => {
  landmarkIndex++;
  if (landmarkIndex < landmarks.length) {
    highlightRidge();
    return;
  }
  ridge.hidden = true;
  scanStatus.textContent = 'All 3 ridges marked ✓';
  scanControl.textContent = 'Play again ↻';
  scanControl.focus({ preventScroll: true });
});
