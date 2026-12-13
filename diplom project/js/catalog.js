export default function initCatalog() {
  const offers = document.querySelector(".catalog__offers");
  if (!offers) return;

  // Плюс и минус
  offers.addEventListener("click", (e) => {
    const btn = e.target.closest(".catalog__counter-btn");
    if (!btn) return;
    const input = btn.parentElement.querySelector(".catalog__counter-input");
    const step = btn.dataset.action === "plus" ? 1 : -1;
    input.value = Math.min(99, Math.max(1, Number(input.value) + step));
  });

  // Сортировка
  const sort = document.querySelector(".catalog__sort");
  const cards = [...offers.children];
  const rules = {
    popular: (a, b) => a.dataset.popular - b.dataset.popular,
    cheap: (a, b) => a.dataset.price - b.dataset.price,
    expensive: (a, b) => b.dataset.price - a.dataset.price,
  };
  sort.addEventListener("change", () => {
    [...cards].sort(rules[sort.value]).forEach((card) => offers.append(card));
  });

  // Показать еще
 const filters = [...document.querySelectorAll(".catalog__filter")];
  const more = document.querySelector(".catalog__show-more");
  let opened = false;

  function getLimit() {
    if (window.matchMedia("(max-width: 376px)").matches) return 2;
    if (window.matchMedia("(max-width: 996px)").matches) return 3;
    return 4;
  }

  function render() {
    const limit = getLimit();
    filters.forEach((f, i) => {
      f.classList.toggle("catalog__filter—hidden", !opened && i >= limit);
    });
    more.hidden = filters.length <= limit;
    more.textContent = opened ? "Скрыть" : "Показать еще";
  }

  more.addEventListener("click", () => {
    opened = !opened;
    render();
  });
  window.addEventListener("resize", render);
  render();
}