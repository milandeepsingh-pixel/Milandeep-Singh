/* Small page behaviour: copy the email address, and pause the two moving lines when they are off screen. */
(() => {
  const copy = document.getElementById('copy'), addr = document.getElementById('addr');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(addr.textContent); copy.textContent = 'Copied'; }
    catch { const r = document.createRange(); r.selectNodeContents(addr); const s = getSelection(); s.removeAllRanges(); s.addRange(r); copy.textContent = 'Selected, now copy it'; }
    setTimeout(() => { copy.textContent = 'Copy address'; }, 2500);
  });
  const watch = new IntersectionObserver(list => list.forEach(e => e.target.classList.toggle('run', e.isIntersecting)));
  document.querySelectorAll('.lane').forEach(l => watch.observe(l));
})();
