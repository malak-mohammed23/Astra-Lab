/**
 * Print a single element instead of the whole page.
 * Adds `printing` to <body> and `print-target` to the element; CSS in
 * globals.css hides everything else while printing.
 */
export function printElement(el: HTMLElement | null) {
  if (!el) return window.print();
  document.body.classList.add("printing");
  el.classList.add("print-target");
  const cleanup = () => {
    document.body.classList.remove("printing");
    el.classList.remove("print-target");
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  window.print();
  // Some browsers fire afterprint late or not at all; clean up on next tick as a fallback.
  setTimeout(cleanup, 1500);
}
