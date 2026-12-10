const switcher = document.querySelector('.switcher');
const buttons = [...switcher.querySelectorAll('button')];

function selectRollout(selected) {
  for (const button of buttons) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const active = button === selected;
    button.setAttribute('aria-pressed', String(active));
    panel.hidden = !active;
    if (!active) panel.querySelector('video').pause();
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => selectRollout(button));
}
selectRollout(buttons[0]);
switcher.hidden = false;
