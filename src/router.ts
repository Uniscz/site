// src/router.ts
import { renderLogin } from "./pages/Login";
import { renderAluno } from "./pages/Aluno";
import { renderCurso } from "./pages/Curso";
import { renderCheckout } from "./pages/Checkout";
import { renderLanding } from "./LandingPremium";

const routes: Record<string, () => void> = {
  "": renderLanding,
  "#/": renderLanding,
  "#/login": renderLogin,
  "#/aluno": renderAluno,
  "#/curso": renderCurso,
  "#/checkout": renderCheckout,
};

export function initRouter() {
  const mount = document.getElementById("app");
  if (!mount) return;

  const handle = () => {
    const hash = window.location.hash || "#/";
    const view = routes[hash] || renderLanding;
    mount.innerHTML = ""; // clear
    view();
  };

  window.addEventListener("hashchange", handle);
  handle();
}
