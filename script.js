const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;

const potato = document.getElementById('potato');
const waveSelect = document.getElementById('wave');
const eyes = document.querySelectorAll('.eye');

function playNote(frequency, buttonEl) {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = waveSelect.value;
  osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

  gain.gain.setValueAtTime(0.35, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.45);

  // Visual feedback
  buttonEl.classList.add('active');
  potato.classList.add('squish');
  setTimeout(() => {
    buttonEl.classList.remove('active');
    potato.classList.remove('squish');
  }, 150);
}

eyes.forEach((eye) => {
  eye.addEventListener('click', () => {
    playNote(parseFloat(eye.dataset.note), eye);
  });
});

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  const targetEye = document.querySelector(`.eye[data-key="${e.key}"]`);
  if (targetEye) {
    playNote(parseFloat(targetEye.dataset.note), targetEye);
  }
});
