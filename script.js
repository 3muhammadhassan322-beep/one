const welcome = document.getElementById('welcome');
const lock = document.getElementById('lock');
const memories = document.getElementById('memories');
const surprise = document.getElementById('surprise');
const dateInput = document.getElementById('dateInput');
const error = document.getElementById('error');

function show(section) {
  [welcome, lock, memories, surprise].forEach(page => page.classList.add('hidden'));
  section.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('beginBtn').addEventListener('click', () => show(lock));
document.getElementById('goBack').addEventListener('click', () => show(welcome));
document.getElementById('surpriseBtn').addEventListener('click', () => show(surprise));
document.getElementById('restartBtn').addEventListener('click', () => show(welcome));

dateInput.addEventListener('input', () => {
  let digits = dateInput.value.replace(/\D/g, '').slice(0, 8);
  if (digits.length > 4) digits = digits.slice(0, 2) + '/' + digits.slice(2, 4) + '/' + digits.slice(4);
  else if (digits.length > 2) digits = digits.slice(0, 2) + '/' + digits.slice(2);
  dateInput.value = digits;
  error.textContent = '';
});

function unlock() {
  if (dateInput.value.trim() === '14/11/2026') {
    error.textContent = '';
    show(memories);
  } else {
    error.textContent = 'That date is not quite right. Try again, my love ♡';
    dateInput.focus();
  }
}

document.getElementById('unlockBtn').addEventListener('click', unlock);
dateInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') unlock();
});
