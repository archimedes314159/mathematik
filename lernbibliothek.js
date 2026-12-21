// Ein eigener Schlüssel pro Kapitel. Die bisherigen Kennungen bleiben gültig.
(() => {
  const chapters = document.querySelectorAll(".lb-chapter[data-progress]");
  const books = [...document.querySelectorAll(".shelf [data-book]")];
  for (const chapter of chapters) {
    const name = chapter.dataset.progress;
    const key = "mathematik." + name + ".v1";
    const book = books.find(link => link.dataset.book === name);
    const title = book?.textContent.trim();
    const boxes = [...chapter.querySelectorAll("[data-hf-pre], [data-hf-goal]")];
    const goals = boxes.filter(box => box.hasAttribute("data-hf-goal"));
    const id = box => box.hasAttribute("data-hf-goal")
      ? "ziel" + box.dataset.hfGoal : "vor" + box.dataset.hfPre;
    function updateBook() {
      if (!book) return;
      const done = goals.length > 0 && goals.every(box => box.checked);
      book.classList.toggle("hf-done", done);
      book.setAttribute("aria-label", title + (done ? ", alle Lernziele abgehakt" : ""));
    }
    function restore() {
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "[]");
        if (Array.isArray(saved)) {
          for (const box of boxes) box.checked = saved.includes(id(box));
        }
      } catch { /* Auch ohne lokalen Speicher bleibt die Checkliste nutzbar. */ }
      updateBook();
    }
    for (const box of boxes) box.addEventListener("change", () => {
      updateBook();
      try {
        localStorage.setItem(key, JSON.stringify(boxes.filter(b => b.checked).map(id)));
      } catch { /* Manche Browser blockieren den lokalen Speicher. */ }
    });
    restore();
    window.addEventListener("pageshow", restore);
    window.addEventListener("storage", event => {
      if (event.key === key || event.key === null) restore();
    });
  }
})();