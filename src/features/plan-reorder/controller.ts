type ActiveDrag = {
  pointerId: number;
  row: HTMLElement;
  from: number;
  to: number;
  startY: number;
};

export function bindPlanReorder({ container, getCount, move, announce }: {
  container: HTMLElement;
  getCount: () => number;
  move: (from: number, to: number) => void;
  announce: (position: number) => void;
}) {
  let drag: ActiveDrag | null = null;

  function clearMarker() {
    container.querySelectorAll('.plan-drop-before,.plan-drop-after').forEach((row) => {
      row.classList.remove('plan-drop-before', 'plan-drop-after');
    });
  }

  function finish() {
    if (!drag) return null;
    const result = drag;
    result.row.style.translate = '';
    result.row.classList.remove('plan-dragging');
    clearMarker();
    drag = null;
    return result;
  }

  container.addEventListener('pointerdown', (event) => {
    const handle = (event.target as Element).closest<HTMLElement>('[data-plan-drag]');
    if (!handle || event.button !== 0 || drag) return;
    const row = handle.closest<HTMLElement>('[data-virtual-index]');
    if (!row) return;
    drag = { pointerId: event.pointerId, row, from: Number(row.dataset.virtualIndex), to: Number(row.dataset.virtualIndex), startY: event.clientY };
    handle.setPointerCapture(event.pointerId);
  });

  document.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const distance = event.clientY - drag.startY;
    if (Math.abs(distance) < 5 && !drag.row.classList.contains('plan-dragging')) return;
    event.preventDefault();
    drag.row.classList.add('plan-dragging');
    drag.row.style.translate = `0 ${distance}px`;
    const rows = [...container.querySelectorAll<HTMLElement>('[data-virtual-index]')]
      .filter((row) => row !== drag.row);
    if (!rows.length) return;
    const next = rows.find((row) => event.clientY < row.getBoundingClientRect().top + row.getBoundingClientRect().height / 2);
    const before = next ? Number(next.dataset.virtualIndex) : Number(rows.at(-1).dataset.virtualIndex) + 1;
    drag.to = Math.max(0, Math.min(getCount() - 1, before > drag.from ? before - 1 : before));
    clearMarker();
    if (drag.to !== drag.from) (next ?? rows.at(-1)).classList.add(next ? 'plan-drop-before' : 'plan-drop-after');
  });

  document.addEventListener('pointerup', (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const result = finish();
    if (result && result.to !== result.from) {
      move(result.from, result.to);
      announce(result.to + 1);
    }
  });
  document.addEventListener('pointercancel', (event) => {
    if (drag?.pointerId === event.pointerId) finish();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') finish();
  });
  container.addEventListener('keydown', (event) => {
    if (!event.altKey || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    const handle = (event.target as Element).closest<HTMLElement>('[data-plan-drag]');
    if (!handle) return;
    const row = handle.closest<HTMLElement>('[data-virtual-index]');
    if (!row) return;
    const from = Number(row.dataset.virtualIndex);
    const to = from + (event.key === 'ArrowUp' ? -1 : 1);
    if (to < 0 || to >= getCount()) return;
    event.preventDefault();
    move(from, to);
    requestAnimationFrame(() => {
      container.querySelector<HTMLElement>(`[data-plan-drag="${handle.dataset.planDrag}"]`)?.focus({ preventScroll: true });
      announce(to + 1);
    });
  });
}
