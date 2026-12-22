try {
  const r = JSON.parse(localStorage.getItem('pomo-running'));
  if (r?.endAt > Date.now()) {
    setMode(r.mode || 'focus');
    endAt = r.endAt;
    remaining = endAt - Date.now();
    lastTick = Date.now();
    // The stopwatch logs its full time, so also count the time the page was closed.
    if (mode === 'watch') lastTick = Math.min(lastTick, Math.max(r.at, segments.at(-1)?.e || 0));
    timer = setInterval(tick, 250);
    $('toggle').textContent = 'Pause';
    show();
  } else if (r?.mode === 'watch' && r.remaining > 0) { // paused stopwatch
    setMode('watch');
    remaining = r.remaining;
    show();
  } else {
    localStorage.removeItem('pomo-running');
    setMode('focus');
  }
} catch {
  setMode('focus');
}
