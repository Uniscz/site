// src/pages/Checkout.tsx
export function renderCheckout() {
  const mount = document.getElementById("app")!;
  mount.innerHTML = `
    <section class="min-h-screen p-6 max-w-3xl mx-auto">
      <h1 class="text-2xl font-bold mb-2">Assinar o curso</h1>
      <p class="text-sm opacity-70 mb-4">Ao finalizar o pagamento, seu acesso é liberado automaticamente.</p>
      <a id="checkoutLink" class="inline-block rounded-xl px-4 py-3 bg-black text-white font-semibold" target="_blank" rel="noopener">Ir para o checkout</a>
      <p class="text-xs opacity-60 mt-3">Após o pagamento, você será redirecionado de volta e também receberá e-mail com o link de acesso.</p>
    </section>
  `;
  // Trocar para o link oficial quando disponível
  const link = document.getElementById("checkoutLink") as HTMLAnchorElement;
  link.href = "https://www.asaas.com/c/sf24e6hym93upjk6";
}
