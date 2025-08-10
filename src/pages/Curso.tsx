// src/pages/Curso.tsx
import { requireAuth } from "../lib/auth";
import { supabase } from "../lib/supabase";

async function canAccess() {
  const session = await supabase.auth.getSession();
  const userId = session.data.session?.user.id;
  if (!userId) return false;
  const { data } = await supabase.from("enrollments").select("status").eq("user_id", userId).single();
  return data?.status === "active";
}

export async function renderCurso() {
  const ok = await requireAuth();
  if (!ok) return;

  const mount = document.getElementById("app")!;
  if (!(await canAccess())) {
    window.location.hash = "#/aluno";
    return;
  }

  mount.innerHTML = `
    <section class="min-h-screen p-6 max-w-4xl mx-auto">
      <header class="mb-6">
        <h1 class="text-2xl font-bold">Curso — Módulos</h1>
        <p class="text-sm opacity-70">Conteúdo placeholder. Subiremos vídeos/links quando estiverem prontos.</p>
      </header>

      <div class="grid gap-4">
        <article class="rounded-2xl border p-4">
          <h2 class="font-semibold">Módulo 1 — Fundamentos</h2>
          <ul class="text-sm opacity-80 list-disc pl-5">
            <li>Video: link YouTube não listado (placeholder)</li>
            <li>PDF: Guia do aluno (placeholder)</li>
          </ul>
        </article>
        <article class="rounded-2xl border p-4">
          <h2 class="font-semibold">Módulo 2 — Workflow IA</h2>
          <p class="text-sm opacity-80">Placeholder de conteúdo.</p>
        </article>
      </div>
    </section>
  `;
}
