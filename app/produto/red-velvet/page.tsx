import Link from 'next/link';

export default function ProdutoDetalhe() {
  return (
    <div className="bg-surface text-on-surface font-body-md selection:bg-secondary-container selection:text-on-secondary-container min-h-screen pb-32">
      <header className="bg-surface/80 backdrop-blur-md text-primary docked full-width top-0 sticky z-50 border-b border-outline-variant/30 shadow-sm">
        <div className="flex justify-between items-center px-gutter py-xs w-full max-w-screen-xl mx-auto">
          <Link href="/catalogo" className="p-2 hover:bg-surface-container-high/50 transition-colors rounded-full active:scale-95 duration-150">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <h1 className="font-headline-md text-headline-md-mobile text-primary italic uppercase tracking-widest">AMOR EM PEDAÇOS BQ</h1>
          <button className="p-2 hover:bg-surface-container-high/50 transition-colors rounded-full active:scale-95 duration-150">
            <span className="material-symbols-outlined">favorite</span>
          </button>
        </div>
      </header>

      <main className="pb-32 max-w-screen-md mx-auto">
        <section className="relative w-full aspect-[4/5] md:aspect-video overflow-hidden">
          <div className="flex h-full overflow-x-auto snap-x snap-mandatory no-scrollbar" id="gallery">
            <div className="min-w-full h-full snap-center">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMmP_f088TobhegF3FwdLfxU6R4v2-84B7quTEqiIUgdNin3rV84_DSLlXQxOWkFJnthxHOhnp_IskesI-VP62lNP6r5TrqLmcAmWxc47DhIsEEGw7Xpwjn_m98uLWi1TkaosCC1sXokbcKs5huGC6XZBQrxwoy2utA5K6G_6X6lkTMgIpv1HfrIxNYHkT4wCT5XB9CYmr7UJnShq74G0UujAOHAEOoQz1_-LMyFFi1rmHr5RyRphPeclIaG0Ysb5NQ995L16xrQ" alt="Red Velvet Jar" />
            </div>
            <div className="min-w-full h-full snap-center">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIMcRVsPlGOa1mF1b8Z9mgo-CwVBIO4WgjOjrAQbT7DDyV4l2hCJUr36vgj1uWTd8evXKdiGi-F-0KEX_YwOecb0TKeTsA_EuhMd8nCG3xkS34xL0H2H6u7lVh2R8dWcjM2OZ4sJlzWPWRUKuQ5CtDDrms18LAs0fO0lP840imhaR7DWg_kitPIPtsQ5kb08ypCsbRbo_ON8q4ZLKvHgpJUjiSG9Df1EEDcFFvuLMsX8Wsx57MOCxVOmKDtZ_Nfy-RBk_Js65OrQ" alt="Red Velvet Texture" />
            </div>
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            <div className="w-8 h-1 bg-primary rounded-full"></div>
            <div className="w-2 h-1 bg-outline-variant/50 rounded-full"></div>
            <div className="w-2 h-1 bg-outline-variant/50 rounded-full"></div>
          </div>
        </section>

        <section className="px-container-padding pt-lg space-y-2">
          <div className="flex justify-between items-start">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Bolo de Pote Red Velvet</h2>
            <span className="font-title-lg text-title-lg text-primary">R$ 18,90</span>
          </div>
          <p className="font-body-md text-on-surface-variant italic">&quot;Transformando momentos em doces lembranças&quot;</p>
          <div className="flex items-center gap-1 pt-2">
            <div className="flex text-primary">
              <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star_half</span>
            </div>
            <span className="font-label-md text-label-md text-outline">4.8 (124 avaliações)</span>
          </div>
        </section>

        <section className="px-container-padding mt-lg space-y-md">
          <div className="border-b border-outline-variant/20 pb-md">
            <h3 className="font-title-lg text-label-md uppercase tracking-widest text-primary mb-xs">Descrição</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Nossa versão do clássico americano. Camadas de massa aveludada com toque de cacau, recheadas com um generoso e equilibrado creme de cream cheese artesanal. Finalizado com farelos do próprio bolo para uma experiência visual e gustativa inesquecível.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-xs">
            <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
              <span className="material-symbols-outlined text-primary mb-2">nutrition</span>
              <h4 className="font-label-md text-label-md uppercase text-on-surface">Nutricional</h4>
              <p className="text-[11px] text-outline mt-1">Informações detalhadas por porção de 150g.</p>
            </div>
            <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
              <span className="material-symbols-outlined text-primary mb-2">restaurant_menu</span>
              <h4 className="font-label-md text-label-md uppercase text-on-surface">Ingredientes</h4>
              <p className="text-[11px] text-outline mt-1">Cacau, Cream Cheese, Farinha Premium.</p>
            </div>
          </div>
        </section>

        <section className="px-container-padding mt-xl">
          <h3 className="font-title-lg text-label-md uppercase tracking-widest text-primary mb-md">Personalize seu momento</h3>
          <div className="space-y-md">
            <div className="space-y-sm">
              <label className="font-label-md text-label-md text-on-surface block">Cobertura Extra (+ R$ 3,50)</label>
              <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
                <button className="px-4 py-2 rounded-full border border-primary text-primary font-label-md whitespace-nowrap bg-primary/5">Sem extra</button>
                <button className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-label-md whitespace-nowrap hover:bg-surface-container-high transition-colors">Nutella</button>
                <button className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-label-md whitespace-nowrap hover:bg-surface-container-high transition-colors">Geleia de Frutas Vermelhas</button>
              </div>
            </div>
            <div className="space-y-sm">
              <label className="font-label-md text-label-md text-on-surface block">Mensagem no Cartão Presente</label>
              <textarea className="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary font-body-md p-4 placeholder:text-outline/50 rounded-t-xl outline-none" placeholder="Escreva algo especial..." rows={3}></textarea>
            </div>
          </div>
        </section>

        <section className="px-container-padding mt-xl">
          <div className="flex justify-between items-end mb-md">
            <h3 className="font-title-lg text-label-md uppercase tracking-widest text-primary">Avaliações</h3>
            <button className="text-primary font-label-md text-label-md border-b border-primary">Ver todas</button>
          </div>
          <div className="space-y-md">
            <div className="bg-surface-container-lowest p-4 rounded-xl soft-pink-glow border border-outline-variant/10">
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-md text-on-surface">Beatriz M.</span>
                <div className="flex text-primary">
                  <span className="material-symbols-outlined text-[12px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[12px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[12px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[12px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[12px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                </div>
              </div>
              <p className="text-body-md text-on-surface-variant italic">&quot;Simplesmente divino! O recheio é super cremoso e não é enjoativo. A embalagem é um charme à parte.&quot;</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-lg border-t border-outline-variant/20 px-container-padding py-4 z-50 flex items-center gap-md" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 1rem)'}}>
        <div className="flex flex-col">
          <span className="font-label-md text-[10px] text-outline uppercase tracking-wider">Total</span>
          <span className="font-title-lg text-primary">R$ 18,90</span>
        </div>
        <Link href="/checkout" className="flex-1 h-14 bg-on-primary-container text-white font-label-md text-label-md uppercase tracking-[0.2em] rounded-full flex items-center justify-center gap-2 premium-gold-gradient shadow-lg active:scale-95 transition-transform">
          <span className="material-symbols-outlined">shopping_bag</span>
          Adicionar ao Carrinho
        </Link>
      </footer>
    </div>
  );
}
