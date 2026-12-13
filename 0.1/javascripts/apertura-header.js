/* Apertura documentation header: integrated wordmark and app-only printing. */
(() => {
  "use strict";

  const root = document.documentElement;
  const showTitleAt = 110;
  const showWordmarkAt = 75;
  let scrolled = window.scrollY >= showTitleAt;
  let scheduled = false;

  function updateState() {
    scheduled = false;
    const y = window.scrollY;
    if (!scrolled && y >= showTitleAt) scrolled = true;
    if (scrolled && y <= showWordmarkAt) scrolled = false;
    root.classList.toggle("apertura-brand-scrolled", scrolled);
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateState);
  }

  async function printDocument() {
    try {
      await window.pywebview.api.print_document();
    } catch (error) {
      console.error("Apertura printing:", error);
      window.alert("Could not open print preview.");
    }
  }

  function setupPrint() {
    if (typeof window.pywebview?.api?.print_document !== "function") return;
    const search = document.querySelector('.md-header [data-md-component="search"]');
    if (!search || document.getElementById("apertura-print")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.id = "apertura-print";
    button.className = "md-header__button md-icon";
    const mac = window.pywebview.platform === "cocoa";
    button.title = mac ? "Print (⌘P)" : "Print (Ctrl+P)";
    button.setAttribute("aria-label", "Print");
    button.setAttribute("aria-keyshortcuts", mac ? "Meta+P" : "Control+P");
    button.innerHTML = `<svg class="lucide" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
      aria-hidden="true" focusable="false">
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
      <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/>
      <rect x="6" y="14" width="12" height="8" rx="1"/>
    </svg>`;
    button.addEventListener("click", printDocument);
    search.after(button);
  }

  function setup() {
    setupPrint();
    updateState();
  }

  window.addEventListener("pywebviewready", setupPrint);
  window.addEventListener("keydown", (event) => {
    if (typeof window.pywebview?.api?.print_document !== "function") return;
    const mac = window.pywebview.platform === "cocoa";
    const printModifier = mac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
    if (event.defaultPrevented || !printModifier || event.altKey || event.shiftKey ||
        event.key.toLowerCase() !== "p") return;
    event.preventDefault();
    if (!event.repeat) void printDocument();
  });

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });

  // Initialise independently of the optional instant-navigation stream.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup, { once: true });
  } else {
    setup();
  }
  if (window.document$?.subscribe) {
    window.document$.subscribe(setup);
  }
})();
