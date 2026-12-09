// Efecto "magnético" para botones. Idempotente: con ClientRouter el init
// puede llamarse varias veces sobre el mismo nodo sin duplicar listeners.
export function bindMagnetic(btn: HTMLElement | null) {
  if (!btn || btn.dataset.magneticBound === '1') return;
  btn.dataset.magneticBound = '1';

  btn.addEventListener('mousemove', (e: MouseEvent) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0px, 0px) scale(1)';
  });
}
