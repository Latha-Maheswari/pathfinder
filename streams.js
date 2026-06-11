// Toggle Class 10 / Class 12 content
function selectClass(cls, btn) {
  document.querySelectorAll('.class-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.getElementById('content-10').classList.toggle('hidden', cls !== '10');
  document.getElementById('content-12').classList.toggle('hidden', cls !== '12');
}

// Switch stream panels (Class 10)
function selectStream(stream, btn) {
  document.querySelectorAll('.stream-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.stream-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + stream).classList.add('active');
}

// Switch degree panels (Class 12)
function selectDegree(stream, btn) {
  document.querySelectorAll('.stream-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.degree-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('degree-' + stream).classList.add('active');
}
// Auto open stream from URL hash
window.addEventListener('load', () => {
  const hash = window.location.hash;
  if (hash === '#commerce') {
    const btn = document.querySelector('.commerce-tab');
    selectStream('commerce', btn);
  } else if (hash === '#arts') {
    const btn = document.querySelector('.arts-tab');
    selectStream('arts', btn);
  } else if (hash === '#science') {
    const btn = document.querySelector('.science-tab');
    selectStream('science', btn);
  }
});