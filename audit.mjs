export function auditIconButtons(root = document, tolerance = 0.5) {
  const results = [];
  for (const button of root.querySelectorAll('[data-icon-button]')) {
    if (!button.getClientRects().length) continue;
    const icon = button.querySelector('[data-icon]');
    if (!icon || !icon.getClientRects().length) {
      results.push({pass:false, reason:'Missing visible icon'}); continue;
    }
    const b = button.getBoundingClientRect(), i = icon.getBoundingClientRect();
    const dx = i.x + i.width/2 - b.x - b.width/2;
    const dy = i.y + i.height/2 - b.y - b.height/2;
    results.push({label:button.getAttribute('aria-label') || button.id || '', dx, dy, pass:Math.abs(dx)<=tolerance && Math.abs(dy)<=tolerance});
  }
  return {checked:results.length, pass:results.length>0 && results.every(r=>r.pass), results};
}
