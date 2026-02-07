(() => {
  const monthYear = document.getElementById('month-year');
  const daysGrid = document.getElementById('days');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  const today = new Date();
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth(); // 0-11

  function render() {
    monthYear.textContent = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' })
      .format(new Date(viewYear, viewMonth));

    daysGrid.innerHTML = '';

    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstOfMonth.getDay(); // 0=Sun

    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    // Fill previous month's tail
    for (let i = startWeekday - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      const el = buildDayElement(viewYear, viewMonth - 1, d, true);
      daysGrid.appendChild(el);
    }

    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      const el = buildDayElement(viewYear, viewMonth, d, false);
      daysGrid.appendChild(el);
    }

    // Fill next month's head to complete weeks
    const total = daysGrid.children.length;
    const remainder = total % 7;
    if (remainder !== 0) {
      const need = 7 - remainder;
      for (let i = 1; i <= need; i++) {
        const el = buildDayElement(viewYear, viewMonth + 1, i, true);
        daysGrid.appendChild(el);
      }
    }
  }

  function buildDayElement(y, m, d, isOtherMonth) {
    const el = document.createElement('div');
    el.className = 'day' + (isOtherMonth ? ' other-month' : '');
    el.textContent = d;

    // Normalize month/year for comparisons
    const norm = new Date(y, m, d);
    if (norm.getFullYear() === today.getFullYear() && norm.getMonth() === today.getMonth() && norm.getDate() === today.getDate()) {
      const wrap = document.createElement('div');
      wrap.className = 'day today';
      wrap.textContent = d;
      return wrap;
    }

    return el;
  }

  prevBtn.addEventListener('click', () => {
    viewMonth -= 1;
    if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
    render();
  });

  nextBtn.addEventListener('click', () => {
    viewMonth += 1;
    if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
    render();
  });

  // Initialize
  render();
})();
