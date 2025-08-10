// src/pages/Aluno.tsx
import { requireAuth, signOut } from "../lib/auth";
import { supabase } from "../lib/supabase";

async function fetchEnrollment() {
  const session = await supabase.auth.getSession();
  const userId = session.data.session?.user.id;
  if (!userId) return { status: "no-auth" };
  const { data, error } = await supabase.from("enrollments").select("*").eq("user_id", userId).single();
  if (error) return { status: "not-found" };
  return data;
}

export async function renderAluno() {
  const ok = await requireAuth();
  if (!ok) return;

  const mount = document.getElementById("app")!;
  mount.innerHTML = `
    <section class="min-h-screen p-6 max-w-3xl mx-auto">
      <header class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-bold">Área do Aluno</h1>
        <button id="logout" class="text-sm underline">Sair</button>
      </header>

      <div id="state" class="rounded-2xl border p-4"></div>

      <div class="mt-6 grid gap-4">
        <a href="#/curso" class="block rounded-2xl border p-4 hover:shadow">
          <h2 class="font-semibold">Módulos e Aulas</h2>
          <p class="text-sm opacity-70">Acesse suas aulas quando estiver liberado.</p>
        </a>
      </div>
    </section>
  `;

  document.getElementById("logout")!.onclick = signOut;

  const state = document.getElementById("state")! as HTMLDivElement;
  state.innerHTML = "<p>Checando sua assinatura...</p>";
  const enrollment = await fetchEnrollment();
  if ((enrollment as any).status === "active") {
    state.innerHTML = "<p class='text-green-700'>✅ Assinatura ativa — acesso liberado.</p>";
  } else {
    state.innerHTML = `
      <div>
        <p class="mb-2">⚠️ Assinatura não encontrada ou inativa.</p>
        <a href="#/checkout" class="inline-block rounded-xl px-4 py-2 bg-black text-white">Assinar agora</a>
      </div>
    `;
  }
}
