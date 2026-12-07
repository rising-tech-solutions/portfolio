const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');
const art = document.querySelector('.art');
let frame = 0;
let pitch = 0;
let yaw = 0;

function resetTilt() {
  cancelAnimationFrame(frame);
  frame = 0;
  art.style.removeProperty('--pitch');
  art.style.removeProperty('--yaw');
}

art.addEventListener('pointermove', (event) => {
  if (!motion.matches || event.pointerType === 'touch') return;
  const bounds = art.getBoundingClientRect();
  pitch = (0.5 - (event.clientY - bounds.top) / bounds.height) * 16;
  yaw = ((event.clientX - bounds.left) / bounds.width - 0.5) * 20;
  if (frame) return;
  frame = requestAnimationFrame(() => {
    art.style.setProperty('--pitch', pitch + 'deg');
    art.style.setProperty('--yaw', yaw + 'deg');
    frame = 0;
  });
});
art.addEventListener('pointerleave', resetTilt);
art.addEventListener('pointercancel', resetTilt);
motion.addEventListener('change', resetTilt);

for (const select of document.querySelectorAll('select[data-target]')) {
  const output = document.getElementById(select.dataset.target);
  const update = () => { output.value = select.value; };
  select.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
}
