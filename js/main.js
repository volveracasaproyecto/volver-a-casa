// Calculadora de la bolsa común: cuánto alcanza según lo recaudado.
// Cada vivienda cuesta aprox. $10.000.000 COP; la meta es $50.000.000 (5 viviendas).
(function () {
  const root = document.querySelector('[data-calc]');
  if (!root) return;

  const slider = root.querySelector('#bolsa-monto');
  const amount = root.querySelector('[data-calc-amount]');
  const title = root.querySelector('[data-calc-title]');
  const note = root.querySelector('[data-calc-note]');
  const houses = root.querySelectorAll('[data-calc-houses] svg');
  const picks = root.querySelectorAll('.pick');

  const money = (v) => (v === 0 ? '$0' : '$' + v + '.000.000');

  function render(m) {
    const n = Math.min(5, Math.floor(m / 10));
    const rest = m - n * 10;
    const label = money(m) + ' COP';

    amount.textContent = label;
    slider.value = String(m);
    slider.setAttribute('aria-valuetext', label);

    if (n === 0) {
      title.textContent = 'Aún no alcanza para una vivienda.';
      note.textContent = 'La bolsa sigue sumando hasta completar el apoyo a la primera familia.';
    } else {
      title.textContent = 'Alcanza para apoyar ' + (n === 1 ? '1 vivienda.' : n + ' viviendas.');
      note.textContent = rest > 0
        ? 'Los ' + money(rest) + ' restantes quedan en la bolsa para la siguiente familia.'
        : n === 5 ? 'Las cinco familias pueden volver a casa.' : 'La bolsa sigue abierta para la siguiente familia.';
    }

    houses.forEach((svg, i) => svg.classList.toggle('on', i < n));
    picks.forEach((btn) => btn.setAttribute('aria-pressed', String(Number(btn.dataset.value) === m)));
  }

  slider.addEventListener('input', () => render(Number(slider.value)));
  picks.forEach((btn) => btn.addEventListener('click', () => render(Number(btn.dataset.value))));

  render(Number(slider.value));
})();
