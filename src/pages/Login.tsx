// src/pages/Login.tsx
import { signInWithEmail } from "../lib/auth";

export function renderLogin() {
  const mount = document.getElementById("app")!;
  mount.innerHTML = `
    <section class="min-h-screen flex items-center justify-center p-6">
      <div class="w-full max-w-md bg-white rounded-2xl shadow p-6">
        <h1 class="text-2xl font-bold mb-2">Acessar área do aluno</h1>
        <p class="text-sm opacity-70 mb-4">Entre com seu e-mail para receber um link mágico.</p>
        <form id="loginForm" class="space-y-3">
          <input id="email" type="email" placeholder="seuemail@exemplo.com" class="w-full border rounded-xl p-3" required />
          <button class="w-full rounded-xl p-3 font-semibold bg-black text-white">Enviar link</button>
        </form>
        <p id="msg" class="text-sm mt-3"></p>
      </div>
    </section>
  `;
  const form = document.getElementById("loginForm") as HTMLFormElement;
  const msg = document.getElementById("msg")!;
  form.onsubmit = async (e) => {
    e.preventDefault();
    const email = (document.getElementById("email") as HTMLInputElement).value;
    try {
      await signInWithEmail(email);
      msg.textContent = "Link enviado! Verifique seu e-mail.";
    } catch (err: any) {
      msg.textContent = err?.message || "Erro ao enviar link.";
    }
  };
}
