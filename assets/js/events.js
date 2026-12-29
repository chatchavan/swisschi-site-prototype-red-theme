// GitHub Pages rebuilds only when a file changes. This keeps events correct
// in between: once an event's day is over in Switzerland, it moves to "Past events".
(function () {
  var today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Zurich', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date());

  var next = document.querySelector('.next[data-day]');
  if (next && next.dataset.day < today) next.hidden = true;

  var upcoming = document.getElementById('upcoming-list');
  var past = document.getElementById('past-list');
  if (!upcoming || !past) return;
  upcoming.querySelectorAll('.event').forEach(function (event) {
    if (event.dataset.day >= today) return;
    event.querySelectorAll('.upcoming-only').forEach(function (el) { el.remove(); });
    past.prepend(event);
  });
  upcoming.querySelector('.empty').hidden = !!upcoming.querySelector('.event');
})();
