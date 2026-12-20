// Tabs: the intro stays put, and #experience, #education, … pick the section below it
const sections = [...document.querySelectorAll("section.page")];
const tabs = [...document.querySelectorAll("[data-tab]")];

function showTab() {
  const name = location.hash.slice(1);
  const target = sections.some((s) => s.id === name) ? name : sections[0].id;
  sections.forEach((s) => { s.hidden = s.id !== target; });
  tabs.forEach((t) => {
    if (t.dataset.tab === target) t.setAttribute("aria-current", "page");
    else t.removeAttribute("aria-current");
  });
}

// Clicking a tab swaps the section without jumping the page
tabs.forEach((t) => t.addEventListener("click", (e) => {
  e.preventDefault();
  history.replaceState(null, "", t.getAttribute("href"));
  showTab();
}));

// Switching language keeps the open tab
const langSwitch = document.querySelector(".lang-switch");
langSwitch?.addEventListener("click", () => {
  langSwitch.href = langSwitch.getAttribute("href").split("#")[0] + location.hash;
});

window.addEventListener("hashchange", showTab);
showTab();
