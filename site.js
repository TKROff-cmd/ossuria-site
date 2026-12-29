// Menu du telephone, tete qui se pose, coeurs qui se brisent pendant la descente, adresse a copier. Sans ce fichier, tout reste lisible.
(() => {
  const h = document.querySelector("header"), m = document.querySelector(".menu"), corps = document.documentElement;
  const poser = () => h.classList.toggle("pose", scrollY > 60); addEventListener("scroll", poser, { passive: true }); poser();
  const menu = o => { corps.classList.toggle("menu-ouvert", o); m.setAttribute("aria-expanded", o); m.setAttribute("aria-label", o ? "Fermer le menu" : "Ouvrir le menu"); };
  m.addEventListener("click", () => menu(m.getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", e => { if (e.key === "Escape" && m.getAttribute("aria-expanded") === "true") { menu(false); m.focus(); } });
  matchMedia("(min-width:861px)").addEventListener("change", () => menu(false)); addEventListener("pageshow", () => menu(false));
  const reste = (g, n) => g.querySelectorAll(".co").forEach((c, i) => c.classList.toggle("brise", i >= n));
  // Les trois derniers coeurs se brisent quand on arrive dessus
  document.querySelectorAll(".ligne").forEach(l => { reste(l, 10); new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); [9, 8, 7].forEach((n, i) => setTimeout(() => reste(l, n), 500 + i * 450)); }, { threshold: 1 }).observe(l); });
  // La colonne : deux coeurs de moins a chaque donjon
  const rail = document.querySelector(".rail"), et = [...document.querySelectorAll(".etage")];
  if (rail) { const suivre = () => { const y = innerHeight * .6; let n = 10; et.forEach((e, i) => { if (e.getBoundingClientRect().top < y) n = 9 - i * 2; }); reste(rail, n); }; addEventListener("scroll", suivre, { passive: true }); suivre(); }
  const c = document.querySelector("[data-copier]");
  if (c) c.addEventListener("click", async () => { try { await navigator.clipboard.writeText(c.dataset.copier); c.textContent = "Adresse copiée"; } catch { getSelection().selectAllChildren(document.querySelector(".adresse code")); c.textContent = "Faites Ctrl + C"; } setTimeout(() => c.textContent = "Copier l’adresse", 2500); });
})();
