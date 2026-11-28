(() => {
  const normalize = (value) => value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es")
    .replace(/\s+/g, " ")
    .trim();

  document.querySelectorAll("[data-live-search]").forEach((input) => {
    const main = input.closest("main");
    const selector = input.dataset.searchItems;
    const status = document.getElementById(input.dataset.searchStatus);

    if (!main || !selector || !status) {
      console.error("La búsqueda necesita una lista, un selector y un estado accesible.");
      return;
    }

    const items = Array.from(main.querySelectorAll(selector));
    if (items.length === 0) {
      console.error(`No se encontraron elementos para la búsqueda: ${selector}`);
      return;
    }

    const glossaryHeadings = Array.from(main.querySelectorAll(".glossary-group"));

    input.addEventListener("input", () => {
      const query = normalize(input.value);
      let matches = 0;

      items.forEach((item) => {
        const isMatch = query === "" || normalize(item.textContent).includes(query);
        item.hidden = !isMatch;
        if (isMatch) matches += 1;
      });

      glossaryHeadings.forEach((heading) => {
        const grid = heading.nextElementSibling;
        if (!grid) return;

        const hasVisibleCards = Array.from(grid.querySelectorAll(".glossary-card"))
          .some((card) => !card.hidden);
        heading.hidden = query !== "" && !hasVisibleCards;
      });

      status.hidden = query === "";
      if (query === "") {
        status.textContent = "";
      } else if (matches === 0) {
        status.textContent = `No se encontraron resultados para «${input.value.trim()}».`;
      } else if (matches === 1) {
        status.textContent = "Se encontró 1 resultado.";
      } else {
        status.textContent = `Se encontraron ${matches} resultados.`;
      }
    });
  });
})();
