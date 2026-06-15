import Link from 'next/link';

export default function Perfil() {
  return (
    <div className="bg-background text-on-background min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="bg-surface/80 backdrop-blur-md text-primary docked full-width top-0 sticky z-50 border-b border-outline-variant/30 shadow-sm">
        <div className="flex justify-between items-center px-gutter py-xs w-full max-w-screen-xl mx-auto">
          <button className="p-2 hover:bg-surface-container-high/50 transition-colors rounded-full active:scale-95 duration-150">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="font-headline-md text-headline-md-mobile text-primary italic">AMOR EM PEDAÇOS BQ</h1>
          <div className="w-10 h-10 rounded-full border-2 border-primary-container overflow-hidden active:scale-95 duration-150 cursor-pointer">
            <img alt="Profile Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3r-02TwHG5cTep1A6yTbAZUVDytSf3ISmsuI4hukFPunoiAtjdsASd8XgnGVAUBu88_UwNDGQFexVg1i9CqNB4ROR2RueERVSjonLVE-z_HB1B3UFAgjtjHRbRQ_cjQaJMQGveZmao2h4tdRszQ5mB7pRJ4Ka4XPKlQPaSANGa5NF-Pu0U9Dzz0CK_OCvY-3iyY890Zki73ojQNHcxIQuBFusBQs47ksL8jhY8FgSagELG6K9GR_xhH8XnXVsO-73hJiVwo2Aiw" />
          </div>
        </div>
      </header>

      <main className="px-container-padding pt-md max-w-screen-md mx-auto space-y-lg">
        {/* User Header Profile */}
        <section className="flex items-center gap-md">
          <div className="relative">
            <div className="w-20 h-20 rounded-full border-2 border-primary overflow-hidden">
              <img alt="User" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8VruFbz0zdcqeVBlZojf_1OjRrXRxU_Vfwv3wZxFYoIlNsNXPlsGUgSQff6XSw2B1CWRuLyVyuziGa3XZjPfwikgwSLVTSlUKmWSrfVaIzg6OPUBc6kCSquOgyetAPtTXFoRsHXJ-IOEu5cZsEiba5uCItklStHqx-TQlBF7v0aa9vl4Almu0b9dzjOVYFx4FMFVKC_zz0UcFcQ4F-j8oIAQOk0TddSUoy9-H9GkJmgRZH5l_jq0t6wW31h-EpQjeUNoNmct1Og" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-primary text-white p-1 rounded-full border-2 border-surface">
              <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>
            </div>
          </div>
          <div>
            <h2 className="font-headline-md text-headline-md-mobile text-on-surface">Olá, Maria Helena</h2>
            <p className="font-body-md text-on-surface-variant flex items-center gap-xs">
              <span className="material-symbols-outlined text-sm">stars</span>
              Cliente VIP desde 2023
            </p>
          </div>
        </section>

        {/* Loyalty Card */}
        <section className="premium-black-card rounded-xl p-md shadow-xl text-white relative">
          <div className="flex justify-between items-start mb-lg">
            <div className="space-y-1">
              <p className="font-label-md text-outline-variant tracking-widest uppercase relative z-10">Fidelidade Premium</p>
              <h3 className="font-headline-lg-mobile gold-gradient bg-clip-text text-transparent uppercase font-bold tracking-wider relative z-10">Categoria Ouro</h3>
            </div>
            <span className="material-symbols-outlined text-primary-container text-4xl relative z-10" style={{fontVariationSettings: "'FILL' 1"}}>workspace_premium</span>
          </div>

          <div className="space-y-sm relative z-10">
            <div className="flex justify-between items-end">
              <div>
                <p className="font-label-md text-outline-variant">Pontos Acumulados</p>
                <p className="font-display-lg text-primary-fixed tracking-tight">2.450 <span className="text-title-lg font-normal">pts</span></p>
              </div>
              <div className="text-right">
                <p className="font-label-md text-outline-variant">Próximo Nível: Diamante</p>
                <p className="font-body-md text-white/80">Faltam 550 pts</p>
              </div>
            </div>
            {/* Progress Bar */}
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full gold-gradient rounded-full" style={{ width: '78%'}}></div>
            </div>
          </div>
          
          <div className="mt-md flex justify-between items-center pt-md border-t border-white/10 relative z-10">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-primary-container border-2 border-inverse-surface flex items-center justify-center text-[10px] font-bold">10%</div>
              <div className="w-8 h-8 rounded-full bg-secondary border-2 border-inverse-surface flex items-center justify-center text-[10px] font-bold">FREE</div>
            </div>
            <p className="font-label-md italic text-primary-fixed">Vantagens exclusivas ativas</p>
          </div>
        </section>

        {/* Rewards Section */}
        <section className="space-y-sm">
          <div className="flex justify-between items-center">
            <h3 className="font-title-lg text-on-surface">Minhas Recompensas</h3>
            <button className="text-primary font-label-md hover:underline">Ver tudo</button>
          </div>
          <div className="grid grid-cols-2 gap-sm">
            <div className="bg-surface-container-low border border-outline-variant/30 p-sm rounded-xl flex flex-col justify-between h-32 hover:shadow-md transition-shadow">
              <div>
                <span className="material-symbols-outlined text-primary mb-xs">account_balance_wallet</span>
                <p className="font-label-md text-on-surface-variant">Cashback Disponível</p>
              </div>
              <p className="font-title-lg text-on-surface">R$ 42,90</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant/30 p-sm rounded-xl flex flex-col justify-between h-32 hover:shadow-md transition-shadow">
              <div>
                <span className="material-symbols-outlined text-secondary mb-xs">confirmation_number</span>
                <p className="font-label-md text-on-surface-variant">Cupons Exclusivos</p>
              </div>
              <p className="font-title-lg text-on-surface">03 ativos</p>
            </div>
          </div>
        </section>

        {/* Missões Section */}
        <section className="space-y-sm">
          <h3 className="font-title-lg text-on-surface">Missões Doces</h3>
          <div className="space-y-xs">
            <div className="bg-surface border border-outline-variant/20 rounded-xl p-sm flex items-center gap-md">
              <div className="w-12 h-12 rounded-lg bg-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">cake</span>
              </div>
              <div className="flex-1">
                <p className="font-label-md text-on-surface font-bold">Complete 5 pedidos</p>
                <p className="text-[11px] text-on-surface-variant mb-xs">Ganhe 200 pontos bônus</p>
                <div className="w-full h-1.5 bg-surface-container-highest rounded-full">
                  <div className="h-full bg-secondary rounded-full" style={{ width: '60%'}}></div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-label-md text-secondary">3/5</p>
              </div>
            </div>

            <div className="bg-surface border border-outline-variant/20 rounded-xl p-sm flex items-center gap-md opacity-75">
              <div className="w-12 h-12 rounded-lg bg-primary-container/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">reviews</span>
              </div>
              <div className="flex-1">
                <p className="font-label-md text-on-surface font-bold">Avalie sua última compra</p>
                <p className="text-[11px] text-on-surface-variant mb-xs">Ganhe R$ 5,00 em cashback</p>
                <div className="w-full h-1.5 bg-surface-container-highest rounded-full">
                  <div className="h-full bg-primary rounded-full" style={{ width: '0%'}}></div>
                </div>
              </div>
              <button className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full font-label-md text-[10px]">COMEÇAR</button>
            </div>
          </div>
        </section>

        {/* Settings */}
        <section className="space-y-xs pb-lg">
          <div className="bg-white/50 border border-outline-variant/20 rounded-xl overflow-hidden">
            <button className="w-full p-md flex items-center justify-between hover:bg-surface-container-low transition-colors border-b border-outline-variant/10">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-on-surface-variant">person_outline</span>
                <span className="font-body-md">Dados Pessoais</span>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
            </button>
            <button className="w-full p-md flex items-center justify-between hover:bg-surface-container-low transition-colors border-b border-outline-variant/10">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-on-surface-variant">favorite</span>
                <span className="font-body-md">Meus Favoritos</span>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
            </button>
            <Link href="/admin/performance" className="w-full p-md flex items-center justify-between hover:bg-surface-container-low transition-colors border-b border-outline-variant/10 text-primary">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary">admin_panel_settings</span>
                <span className="font-body-md font-bold">Area Admin</span>
              </div>
              <span className="material-symbols-outlined text-primary">chevron_right</span>
            </Link>            
            <button className="w-full p-md flex items-center justify-between hover:bg-surface-container-low transition-colors">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-on-surface-variant">settings</span>
                <span className="font-body-md">Configurações</span>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="bg-surface/90 backdrop-blur-lg border-t border-outline-variant/20 fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-2 shadow-lg z-50 rounded-t-xl" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.5rem)'}}>
        <Link href="/" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
          <span className="material-symbols-outlined">home</span>
          <span className="font-label-md text-label-md mt-1">Início</span>
        </Link>
        <Link href="/catalogo" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
          <span className="material-symbols-outlined">cake</span>
          <span className="font-label-md text-label-md mt-1">Catálogo</span>
        </Link>
        <Link href="/checkout" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
          <span className="material-symbols-outlined">shopping_bag</span>
          <span className="font-label-md text-label-md mt-1">Pedidos</span>
        </Link>
        <Link href="/perfil" className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>person</span>
          <span className="font-label-md text-label-md mt-1">Perfil</span>
        </Link>
      </nav>
    </div>
  );
}
