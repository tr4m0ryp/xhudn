// Module items shown in a different order than Canvas lists them. Each entry
// in CanvasHide.moduleMoves moves the item whose title matches `move` to just
// after the item matching `after`, within the same module, on the Modules page
// and the course home. Canvas re-renders lists, so the move is re-applied.
var CanvasHide = globalThis.CanvasHide || (globalThis.CanvasHide = {});

CanvasHide.runModuleOrder = function () {
  const moves = CanvasHide.moduleMoves || [];
  if (!moves.length) return;
  const title = (li) =>
    (li.querySelector(".ig-title, .item_name a, .title") || li).textContent.trim();

  const apply = () => {
    for (const list of document.querySelectorAll("ul.context_module_items")) {
      const items = [...list.children].filter((li) => li.matches("li.context_module_item"));
      for (const { move, after } of moves) {
        const item = items.find((li) => move.test(title(li)));
        const anchor = items.find((li) => after.test(title(li)));
        // Already in place: leave the DOM alone so the observer settles.
        if (!item || !anchor || anchor.nextElementSibling === item) continue;
        anchor.after(item);
      }
    }
  };

  apply();
  document.addEventListener("DOMContentLoaded", apply, { once: true });
  new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
};
