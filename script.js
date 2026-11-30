// ===== EDITE AQUI =====
const WHATSAPP = "5511999999999"; // DDI + DDD + número, só dígitos
const ENDERECO = "Rua Exemplo, 123 - Centro, São Paulo - SP";
// ======================

const wa = (t) => `https://wa.me/${WHATSAPP}${t ? "?text=" + encodeURIComponent(t) : ""}`;
const hello = "Olá! Vim pelo site da Barbe House.";
["wa", "wa2"].forEach((id) => (document.getElementById(id).href = wa(hello)));
document.getElementById("map").href =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ENDERECO);

const burger = document.querySelector(".burger");
const menu = document.getElementById("menu");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
};
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));

const dia = document.querySelector('[name="dia"]');
dia.min = new Date().toISOString().split("T")[0];

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const err = document.getElementById("err");
  if (![...f.values()].every((v) => String(v).trim())) {
    err.textContent = "Preencha nome, serviço, dia e horário para continuar.";
    return;
  }
  err.textContent = "";
  const [y, m, d] = f.get("dia").split("-");
  const msg = `Olá! Quero agendar na Barbe House.\nNome: ${f.get("nome")}\nServiço: ${f.get("servico")}\nDia: ${d}/${m}/${y}\nHorário: ${f.get("hora")}`;
  window.open(wa(msg), "_blank", "noopener");
});

// ===== imersão =====
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = document.querySelector(".hero");
if (!reduce) {
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", e.clientX - r.left + "px");
    hero.style.setProperty("--my", e.clientY - r.top + "px");
  });
  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => {
      if (scrollY < innerHeight) hero.style.setProperty("--py", scrollY * 0.18);
      tick = false;
    });
  }, { passive: true });
}
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll("main > section:not(.hero)").forEach((s) => { s.classList.add("rv"); io.observe(s); });
