(() => {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Task estimator
  const calcForm = document.getElementById('estimatorForm');
  const totalEl = document.getElementById('calcTotal');
  const termEl = document.getElementById('calcTerm');
  const briefEl = document.getElementById('briefPreview');
  const copyBtn = document.getElementById('copyBriefBtn');
  const copyStatus = document.getElementById('copyStatus');

  const formatRub = (n) => `${Math.round(n).toLocaleString('ru-RU')} ₽`;

  const updateEstimate = () => {
    if (!calcForm || !totalEl || !termEl || !briefEl) return;

    const taskInput = calcForm.querySelector('input[name="task"]:checked');
    const basePrice = Number(taskInput?.dataset.price || 10000);
    const baseLabel = taskInput?.dataset.label || 'Лендинг под ключ';
    const baseDays = taskInput?.dataset.days || '4–6 дней';

    let extrasPrice = 0;
    const extrasLabels = [];
    calcForm.querySelectorAll('input[name="extra"]:checked').forEach((el) => {
      extrasPrice += Number(el.dataset.price || 0);
      extrasLabels.push(el.dataset.label || el.value);
    });

    const total = basePrice + extrasPrice;
    const prefix = taskInput?.value === 'fixes' ? 'от ' : '';
    totalEl.textContent = `${prefix}${formatRub(total)}`;
    termEl.textContent = `Срок: ${baseDays}`;

    const extrasText = extrasLabels.length
      ? `Дополнительно: ${extrasLabels.join(', ')}.`
      : 'Дополнительно: без доп. опций.';

    briefEl.value = `Здравствуйте! Интересует: ${baseLabel}. ${extrasText} Ориентир по калькулятору: ${prefix}${formatRub(total)} (${baseDays}). Моя ниша и задача: `;
  };

  if (calcForm) {
    calcForm.addEventListener('change', updateEstimate);
    updateEstimate();
  }

  // Preselect task from pricing buttons
  document.querySelectorAll('[data-select-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-select-task');
      const target = document.querySelector(`input[name="task"][value="${value}"]`);
      if (target) {
        target.checked = true;
        updateEstimate();
      }
    });
  });

  // Copy brief message
  if (copyBtn && briefEl) {
    copyBtn.addEventListener('click', async () => {
      const text = briefEl.value.trim();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        if (copyStatus) copyStatus.textContent = 'Скопировано в буфер';
      } catch {
        briefEl.select();
        document.execCommand('copy');
        if (copyStatus) copyStatus.textContent = 'Скопировано';
      }
      setTimeout(() => {
        if (copyStatus) copyStatus.textContent = '';
      }, 2600);
    });
  }
})();
