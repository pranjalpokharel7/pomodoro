try {
  const r = JSON.parse(localStorage.getItem('pomo-running'));
  if (r?.endAt) {
    setMode(r.mode || 'focus');
    planned = r.planned || planned;
    endAt = r.endAt;
    // The session logs its full time, so also count the time the page was closed.
    lastTick = Math.min(Date.now(), endAt, Math.max(r.at || 0, segments.at(-1)?.e || 0) || Infinity);
    timer = setInterval(tick, 250);
    $('toggle').textContent = 'Pause';
    tick(); // finishes it right away if it ended while the page was closed
  } else if (r?.remaining > 0) { // paused
    setMode(r.mode || 'focus');
    planned = r.planned || planned;
    remaining = r.remaining;
    show();
  } else {
    localStorage.removeItem('pomo-running');
    setMode('focus');
  }
} catch {
  setMode('focus');
}
