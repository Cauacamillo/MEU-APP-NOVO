import Link from 'next/link';

export default function Delivery() {
  return (
    <div className="bg-surface font-body-md text-on-surface overflow-x-hidden min-h-screen">
      <header className="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md text-primary dark:text-primary-fixed-dim border-b border-outline-variant/30 shadow-sm docked full-width top-0 sticky z-50">
        <div className="flex justify-between items-center px-gutter py-xs w-full max-w-screen-xl mx-auto h-16">
          <Link href="/admin/performance" className="p-2 hover:bg-surface-container-high/50 transition-colors rounded-full active:scale-95 duration-150 text-primary">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <h1 className="font-headline-md text-headline-md-mobile text-primary italic font-bold">AMOR EM PEDAÇOS BQ</h1>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-primary-container">
            <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAMZ5irlwVzhSk0XyswALk_YQJWjSw0gkxbqsySI41x3rC8haZ0RTtOV-pFqTw8GFfaRivpqhguQcrP0ZfJHxbglan0plzYliS8qQeojZjbPp-krlRaKC3I65ZesDtG5eJwyDu-ihI098oeYwfqoVlKOu-zutxopK2OUbKD63Z5H7qRV0lSAQENdcZaF0JsFJuKUUy9RMI-QAFaJLVvQvmo1cy9QXAcCYvUbYBQtdRE8vVB2iEwXuMSTex3ytdvO5kBGV4swdoRw" />
          </div>
        </div>
      </header>

      <main className="relative min-h-[calc(100vh-120px)] pb-32">
        {/* Map Background */}
        <div className="absolute inset-0 z-0 h-full w-full">
          <img alt="Current Location Map" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx85r8zAvI0QCztcy70rjDT5mQL_pkX4UIT9GUfKtdEoo6-lnKFLZYDvh3Ng2NMpHGwIB0j6IesLZ2YSKka-W1Me2tYYi8G44EqsJ2Vd-5Ck1px9ph1t1MuQYLFKvupBqk8VvilyNk0--1OB48ZTz8tvipL6u0c-rsmZWPY6Cld81uaifqu0GwTqA9q5H3cUPe8yWamRRYe47dQvS0XcGcNMXlqmj2fDvm51As49xk7lROPJkyfAwfCww5DzbLhbKnE7jjz-Pxtw" />
          <div className="absolute inset-0 map-gradient-overlay pointer-events-none"></div>
        </div>

        <div className="relative z-10 px-container-padding pt-gutter flex flex-col gap-md max-w-screen-md mx-auto">
          {/* Availability Toggle */}
          <div className="glass-panel bg-surface-container-lowest/80 border border-outline-variant/30 rounded-xl p-sm flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-xs">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface">Online</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer toggle-checkbox" />
              <div className="w-14 h-7 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary-container"></div>
              <span className="ms-3 font-label-md text-label-md text-on-surface">Disponível para entregas</span>
            </label>
          </div>

          {/* Daily Earnings Bento Style */}
          <div className="grid grid-cols-2 gap-sm">
            <div className="col-span-2 glass-panel bg-white/90 border border-outline-variant/20 rounded-2xl p-md shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <span className="material-symbols-outlined text-primary-container opacity-20 text-6xl">payments</span>
              </div>
              <p className="font-label-md text-label-md text-on-surface-variant uppercase mb-xs">Ganhos de Hoje</p>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">R$ 142,50</h2>
              <div className="mt-sm flex gap-sm">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-emerald-600 text-sm">trending_up</span>
                  <span className="text-[10px] font-bold text-emerald-600">+12% vs ontem</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">schedule</span>
                  <span className="text-[10px] font-bold text-on-surface-variant">4h 20m online</span>
                </div>
              </div>
            </div>
            
            <div className="glass-panel bg-white/90 border border-outline-variant/20 rounded-2xl p-sm shadow-sm">
              <p className="font-label-md text-label-md text-on-surface-variant uppercase mb-xs">Entregas</p>
              <p className="font-headline-md text-headline-md text-primary">08</p>
            </div>
            
            <div className="glass-panel bg-white/90 border border-outline-variant/20 rounded-2xl p-sm shadow-sm">
              <p className="font-label-md text-label-md text-on-surface-variant uppercase mb-xs">Avaliação</p>
              <div className="flex items-center gap-1">
                <p className="font-headline-md text-headline-md text-primary">4.9</p>
                <span className="material-symbols-outlined text-primary-container fill text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              </div>
            </div>
          </div>

          {/* New Delivery Popup */}
          <div className="mt-lg animate-bounce-subtle">
            <div className="bg-surface-container-lowest border-2 border-primary-container rounded-2xl overflow-hidden shadow-xl ring-4 ring-primary-container/10">
              <div className="bg-primary-container px-md py-xs flex justify-between items-center">
                <span className="font-label-md text-label-md text-on-primary-container uppercase">Nova Entrega Disponível</span>
                <span className="bg-white/30 text-white px-2 py-0.5 rounded text-[10px] font-bold">URGENTE</span>
              </div>
              <div className="p-md">
                <div className="flex justify-between items-start mb-md">
                  <div>
                    <h3 className="font-title-lg text-title-lg text-on-surface">Encomenda Gourmet #842</h3>
                    <p className="text-on-surface-variant text-xs italic">Cento de Brigadeiros Luxury & Bolo de Pistache</p>
                  </div>
                  <div className="text-right">
                    <p className="font-headline-md text-headline-md text-primary">R$ 18,50</p>
                    <p className="text-[10px] text-on-surface-variant">Taxa + Gorjeta Est.</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-xs mb-md">
                  <div className="flex flex-col items-center p-2 bg-surface-container rounded-xl">
                    <span className="material-symbols-outlined text-primary mb-1">distance</span>
                    <span className="text-[10px] font-bold">2.4 km</span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-surface-container rounded-xl">
                    <span className="material-symbols-outlined text-primary mb-1">timer</span>
                    <span className="text-[10px] font-bold">15 min</span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-surface-container rounded-xl">
                    <span className="material-symbols-outlined text-primary mb-1">alt_route</span>
                    <span className="text-[10px] font-bold">Otimizada</span>
                  </div>
                </div>
                
                <div className="flex gap-sm">
                  <button className="flex-1 py-3 border border-outline text-on-surface rounded-xl font-label-md text-label-md uppercase hover:bg-surface-container-high transition-colors active:scale-95">Recusar</button>
                  <button className="flex-1 py-3 bg-primary-container text-on-primary-container rounded-xl font-label-md text-label-md uppercase font-bold shadow-md hover:opacity-90 active:scale-95 transition-all">Aceitar Entrega</button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation History */}
          <section className="mt-md">
            <div className="flex justify-between items-center mb-sm">
              <h4 className="font-title-lg text-title-lg text-on-surface">Histórico Recente</h4>
              <button className="text-primary font-label-md text-label-md underline underline-offset-4">Ver Tudo</button>
            </div>
            <div className="flex flex-col gap-sm pb-10">
              <div className="bg-white/60 p-sm rounded-xl border border-outline-variant/10 flex items-center gap-md">
                <div className="w-10 h-10 bg-secondary-container/30 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">check_circle</span>
                </div>
                <div className="flex-1">
                  <p className="font-body-md text-on-surface font-semibold">Entrega Finalizada</p>
                  <p className="text-xs text-on-surface-variant">Rua Olegário Maciel, 442 • 14:20</p>
                </div>
                <p className="font-label-md text-label-md text-primary">+ R$ 12,00</p>
              </div>
              <div className="bg-white/60 p-sm rounded-xl border border-outline-variant/10 flex items-center gap-md">
                <div className="w-10 h-10 bg-secondary-container/30 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">check_circle</span>
                </div>
                <div className="flex-1">
                  <p className="font-body-md text-on-surface font-semibold">Entrega Finalizada</p>
                  <p className="text-xs text-on-surface-variant">Av. Bias Fortes, 12 • 13:45</p>
                </div>
                <p className="font-label-md text-label-md text-primary">+ R$ 15,50</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-surface/90 dark:bg-surface-container-lowest/90 backdrop-blur-lg border-t border-outline-variant/20 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] flex justify-around items-center px-4 py-2 z-50 rounded-t-xl" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.5rem)'}}>
        <Link href="/" className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
          <span className="font-label-md text-label-md">Início</span>
        </Link>
        <Link href="/catalogo" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
          <span className="material-symbols-outlined">cake</span>
          <span className="font-label-md text-label-md">Catálogo</span>
        </Link>
        <Link href="/checkout" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
          <span className="material-symbols-outlined">shopping_bag</span>
          <span className="font-label-md text-label-md">Pedidos</span>
        </Link>
        <Link href="/perfil" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
          <span className="material-symbols-outlined">person</span>
          <span className="font-label-md text-label-md">Perfil</span>
        </Link>
      </nav>
    </div>
  );
}
