/* Workforce plan: hires = growth + leavers, where leavers = attrition x average headcount. */
(() => {
  const $ = id => document.getElementById(id), one = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  function work() {
    const now = +$('now').value, goal = +$('goal').value, att = +$('att').value;
    const change = goal - now, leavers = Math.ceil((now + goal) * att / 200), hires = Math.max(0, change + leavers);
    $('nowV').textContent = now; $('goalV').textContent = goal; $('attV').textContent = att + '%';
    $('total').textContent = hires;
    const base = change >= 0 ? `${change} to grow, and ${leavers} to replace people who leave.`
      : `The team gets smaller by ${-change}, and ${one(leavers, 'person is', 'people are')} likely to leave anyway.`;
    const extra = change + leavers;
    $('why').textContent = base + (hires > 0
      ? ` That is about ${one(Math.max(1, Math.round(hires / 12)), 'joiner', 'joiners')} a month, or ${one(Math.ceil(hires / .8), 'offer', 'offers')} if 8 in 10 are accepted.`
      : extra < 0 ? ` That leaves ${one(-extra, 'role', 'roles')} to redeploy or close, so plan that early and fairly.` : ' No hiring is needed.');
  }
  $('plan').addEventListener('input', work);
  $('plan').addEventListener('submit', e => e.preventDefault());
  work();
})();
