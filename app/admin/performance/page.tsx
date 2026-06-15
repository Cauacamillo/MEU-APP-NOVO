import Link from 'next/link';

export default function Performance() {
  return (
    <div className="flex h-screen overflow-hidden bg-background font-body-md text-body-md text-on-surface antialiased">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-surface border-r border-outline-variant/30 z-50">
        <div className="p-gutter h-20 flex items-center">
          <span className="font-headline-md text-headline-md text-primary italic tracking-tight">AMOR EM PEDAÇOS BQ</span>
        </div>
        <nav className="flex-1 mt-md space-y-xs px-xs">
          <Link href="/admin/performance" className="flex items-center gap-sm px-gutter py-xs rounded-lg bg-primary/10 text-primary border-r-4 border-primary transition-all duration-200">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-label-md text-label-md">Dashboard</span>
          </Link>
          <Link href="#" className="flex items-center gap-sm px-gutter py-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high/50 group transition-all duration-200">
            <span className="material-symbols-outlined">storefront</span>
            <span className="font-label-md text-label-md">Franquias</span>
          </Link>
          <Link href="#" className="flex items-center gap-sm px-gutter py-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high/50 group transition-all duration-200">
            <span className="material-symbols-outlined">handshake</span>
            <span className="font-label-md text-label-md">Parceiros</span>
          </Link>
          <Link href="#" className="flex items-center gap-sm px-gutter py-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high/50 group transition-all duration-200">
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-label-md text-label-md">BI</span>
          </Link>
          <Link href="/admin/estoque" className="flex items-center gap-sm px-gutter py-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high/50 group transition-all duration-200">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-label-md text-label-md">Estoque</span>
          </Link>
          <Link href="/delivery" className="flex items-center gap-sm px-gutter py-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high/50 group transition-all duration-200">
            <span className="material-symbols-outlined">two_wheeler</span>
            <span className="font-label-md text-label-md">App Entregador</span>
          </Link>          
        </nav>
        <div className="p-gutter border-t border-outline-variant/20">
          <div className="flex items-center gap-sm p-xs hover:bg-surface-container transition-colors rounded-xl cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold overflow-hidden border border-primary/20">
              <img alt="Admin Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1_G1VPhqF8SN2zean5PUbv9K-oKVZW1Mh2uqQBPwsldICXmCw9-Z5b2D9UB0tXrLHn3Q07Uo-jv0ZLuPSGcQM0y0KBjarOdlBdyow6t7aDVhvdVQEmdRIm68m4pdBLapY7Yj_kBRQib0nOf5kBrpqiCYbt_SoxqBLlYd8XdYZvB_bFri_NpRnxaCCWDf7J24kDyaQTnvDsbEWD3wegkjFSFhkBDbTtkiDfA2IEjKp8rw2pynD5aqKWCp0n2sGMmru8jus_8nxKQ" />
            </div>
            <div className="flex flex-col">
              <span className="font-label-md text-label-md text-on-surface">Admin Master</span>
              <span className="text-[10px] text-on-surface-variant">Sair</span>
            </div>
            <span className="material-symbols-outlined ml-auto text-on-surface-variant text-sm">more_vert</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-surface-container-low overflow-y-auto relative pb-24 md:pb-0">
        <header className="sticky top-0 bg-surface/80 backdrop-blur-md z-40 px-gutter py-xs border-b border-outline-variant/30 flex justify-between items-center h-20">
          <div>
            <h1 className="font-headline-md text-headline-md text-on-surface">Performance Administrativa</h1>
            <p className="text-on-surface-variant text-[12px] uppercase tracking-widest font-semibold opacity-70">Painel de Controle Gourmet</p>
          </div>
          <div className="flex items-center gap-sm">
            <div className="relative hidden sm:block">
              <input className="bg-surface-container-high/50 border-none rounded-full px-gutter py-2 pl-4 pr-10 text-sm focus:ring-1 focus:ring-primary-container w-64 transition-all duration-300 outline-none" placeholder="Buscar relatório..." type="text" />
              <span className="material-symbols-outlined absolute right-3 top-2 text-on-surface-variant">search</span>
            </div>
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </header>

        <div className="p-gutter md:p-lg space-y-md">
          {/* AI Insight */}
          <div className="relative p-md rounded-2xl bg-gradient-to-r from-primary-container to-tertiary-container overflow-hidden shadow-sm group">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            <div className="flex items-center gap-md relative z-10">
              <div className="w-12 h-12 rounded-full bg-white/40 flex items-center justify-center shadow-inner shrink-0">
                <span className="material-symbols-outlined text-primary-fixed" style={{fontVariationSettings: "'FILL' 1"}}>auto_awesome</span>
              </div>
              <div>
                <h3 className="font-title-lg text-title-lg text-on-primary-container">AI Insights</h3>
                <p className="font-body-md text-body-md text-on-primary-container/80">Previsão de alta demanda de 35% para o <strong>Dia dos Namorados</strong>. Considere aumentar o estoque de morangos e embalagens especiais.</p>
              </div>
              <button className="hidden sm:block ml-auto bg-white/60 hover:bg-white text-primary text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest transition-all whitespace-nowrap">Ver Plano</button>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            <div className="bg-surface p-gutter rounded-xl border border-outline-variant/30 hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-xs">
                <span className="text-on-surface-variant text-sm font-label-md uppercase tracking-wider">Receita Total</span>
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">payments</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md">R$ 150.400</span>
                <div className="flex items-center gap-1 text-primary text-xs font-bold mt-1">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  <span>+12.5%</span>
                  <span className="text-on-surface-variant font-normal ml-1">vs mês anterior</span>
                </div>
              </div>
            </div>

            <div className="bg-surface p-gutter rounded-xl border border-outline-variant/30 hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-xs">
                <span className="text-on-surface-variant text-sm font-label-md uppercase tracking-wider">Pedidos Ativos</span>
                <span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform">bakery_dining</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md">42</span>
                <div className="flex items-center gap-1 text-primary text-xs font-bold mt-1">
                  <span className="material-symbols-outlined text-sm">hourglass_empty</span>
                  <span>8 urgentes</span>
                </div>
              </div>
            </div>

            <div className="bg-surface p-gutter rounded-xl border border-outline-variant/30 hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-xs">
                <span className="text-on-surface-variant text-sm font-label-md uppercase tracking-wider">Ticket Médio</span>
                <span className="material-symbols-outlined text-tertiary group-hover:scale-110 transition-transform">receipt_long</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md">R$ 45,90</span>
                <div className="flex items-center gap-1 text-primary text-xs font-bold mt-1">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  <span>+5.2%</span>
                </div>
              </div>
            </div>

            <div className="bg-surface p-gutter rounded-xl border border-outline-variant/30 hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-xs">
                <span className="text-on-surface-variant text-sm font-label-md uppercase tracking-wider">Satisfação</span>
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md">4.9/5.0</span>
                <div className="flex items-center gap-1 text-primary text-xs font-bold mt-1">
                  <span className="material-symbols-outlined text-sm">favorite</span>
                  <span>98% amam</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
            {/* Chart */}
            <div className="lg:col-span-2 bg-surface p-gutter md:p-md rounded-2xl border border-outline-variant/30 overflow-hidden">
              <div className="flex justify-between items-center mb-lg">
                <h2 className="font-title-lg text-title-lg text-on-surface">Crescimento Mensal</h2>
                <select className="text-xs border-none bg-surface-container-low font-bold text-on-surface-variant rounded-full focus:ring-0 outline-none">
                  <option>Últimos 6 Meses</option>
                  <option>Últimos 12 Meses</option>
                </select>
              </div>
              <div className="h-64 w-full relative overflow-hidden flex items-end">
                <div className="absolute inset-0 flex flex-col justify-between py-xs text-[10px] text-on-surface-variant/40 pointer-events-none">
                  <div className="border-b border-outline-variant/10 w-full h-0"></div>
                  <div className="border-b border-outline-variant/10 w-full h-0"></div>
                  <div className="border-b border-outline-variant/10 w-full h-0"></div>
                  <div className="border-b border-outline-variant/10 w-full h-0"></div>
                </div>
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 800 200">
                  <path d="M0,180 Q100,160 200,140 T400,100 T600,60 T800,40" fill="none" stroke="#d4af37" strokeLinecap="round" strokeWidth="4"></path>
                  <path d="M0,180 Q100,160 200,140 T400,100 T600,60 T800,40 L800,200 L0,200 Z" fill="url(#goldGradient)" fillOpacity="0.1"></path>
                  <defs>
                    <linearGradient id="goldGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#d4af37"></stop>
                      <stop offset="100%" stopColor="#d4af37" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <circle cx="400" cy="100" fill="#735c00" r="6"></circle>
                  <circle cx="600" cy="60" fill="#735c00" r="6"></circle>
                  <circle cx="800" cy="40" fill="#735c00" r="6"></circle>
                </svg>
              </div>
              <div className="flex justify-between px-2 mt-sm text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">
                <span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span><span>Mai</span><span>Jun</span>
              </div>
            </div>

            {/* Top Vendas */}
            <div className="bg-surface p-gutter md:p-md rounded-2xl border border-outline-variant/30 flex flex-col h-full">
              <div className="mb-gutter">
                <h2 className="font-title-lg text-title-lg text-on-surface">Top Vendas</h2>
                <p className="text-xs text-on-surface-variant">Produtos mais desejados</p>
              </div>
              <div className="space-y-md flex-1">
                <div className="flex items-center gap-gutter">
                  <div className="w-12 h-12 rounded-lg bg-surface-container overflow-hidden shrink-0 border border-outline-variant/20">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzLgQOiVJUgBnWqFBIjt41HrV1DUVAQQKFG9cOTyHznbR-u31Vn_JolpdG8aiBgWTNoS-aXSP2vZy76icuzGQGiuNWHvMb4QNYLv8i9EPWvv5hyOlwja65Z6iq_w5vjG889I21Z2i8rDzsKHqiPy3MgTlz9UfLRvz_UV5KzUCIpOoq4hG0PYeHg9iW50wmcumGdmB8RP2qkw2WWeQk6fyrUWi_n8t9nNQn9yujwHFYno0O1QGV0iqLmOKsSjs1VpMXLjK6QPMo8w" alt="Bolo Fudge" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-on-surface truncate">Bolo de Fudge Real</p>
                    <p className="text-[10px] text-on-surface-variant">248 unidades vendidas</p>
                  </div>
                  <span className="font-bold text-primary">R$ 89</span>
                </div>

                <div className="flex items-center gap-gutter">
                  <div className="w-12 h-12 rounded-lg bg-surface-container overflow-hidden shrink-0 border border-outline-variant/20">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEL9Afoa-szM0xULQl64OyJFI-hpJF8HtdkZ3DOS9ez6Bbv0u4NZkR8LlwdVllrr5anTXrDBJhLYsRg9p45DUGIsR11Kej1mINke5ygX4QDlGUHyOUwKZqjfJ8qpjNRsTq8JmiNmxNosaq8dmZpCKuSIJ5wfEXFNrqIj3dsAFIUreLUx9Cirtt-xvHgvskZ-hp4xMjqI9hbb_3irLRcLcN20zhAeznKYZe1MzXFlbI7z_WnJREtzTxqKj1uelT0Kc8W2Po8QoyEw" alt="Macarons" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-on-surface truncate">Box Macarons d'Or</p>
                    <p className="text-[10px] text-on-surface-variant">192 unidades vendidas</p>
                  </div>
                  <span className="font-bold text-primary">R$ 120</span>
                </div>

                <div className="flex items-center gap-gutter">
                  <div className="w-12 h-12 rounded-lg bg-surface-container overflow-hidden shrink-0 border border-outline-variant/20">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBFoIJbDOCZ5KaVZvtGecPCIoFUZtfbu3vPI9CSzaLsEeSJ1xI4Zv4fghgkV6MgD7BABRPt9BtwN3G5TvG3_u0gd5T25jEAyrra-_aTbHJou0NBERgds0CFrXpqTuPihWXuLl-1xqIjrDpUxIP91YrR_83uY9E48HJOwqybWoJoDGX_-XjL1oyUJkIdctYYm9qvth0qfyLDOrcVbOhofmZduXPQHlK4ABKL94XWOy8JD9k8xomaR_Aw_S5K914s3RreMCsq1C40A" alt="Naked Cake" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-label-md text-on-surface truncate">Naked Cake Pistache</p>
                    <p className="text-[10px] text-on-surface-variant">115 unidades vendidas</p>
                  </div>
                  <span className="font-bold text-primary">R$ 210</span>
                </div>
              </div>
              <button className="mt-md w-full border border-primary text-primary hover:bg-primary hover:text-white transition-all text-xs font-bold py-3 rounded-xl uppercase tracking-widest">
                Ver Relatório Completo
              </button>
            </div>
          </div>

          <div className="bg-surface rounded-2xl border border-outline-variant/30 overflow-hidden">
            <div className="p-gutter border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low/30">
              <h2 className="font-title-lg text-title-lg text-on-surface">Pedidos Recentes</h2>
              <button className="text-primary text-xs font-bold flex items-center gap-1">
                Ver todos <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-container-high/20 border-b border-outline-variant/10">
                  <tr>
                    <th className="px-gutter py-xs font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">ID Pedido</th>
                    <th className="px-gutter py-xs font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Cliente</th>
                    <th className="px-gutter py-xs font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Data</th>
                    <th className="px-gutter py-xs font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Valor</th>
                    <th className="px-gutter py-xs font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  <tr className="hover:bg-surface-container-low transition-colors">
                    <td className="px-gutter py-md font-bold text-on-surface">#9402</td>
                    <td className="px-gutter py-md">Mariana Almeida</td>
                    <td className="px-gutter py-md text-on-surface-variant">Hoje, 10:45</td>
                    <td className="px-gutter py-md font-bold">R$ 145,00</td>
                    <td className="px-gutter py-md">
                      <span className="px-3 py-1 bg-primary-container text-on-primary-container text-[10px] font-bold rounded-full uppercase">Em Preparo</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low transition-colors">
                    <td className="px-gutter py-md font-bold text-on-surface">#9401</td>
                    <td className="px-gutter py-md">Carlos Silveira</td>
                    <td className="px-gutter py-md text-on-surface-variant">Hoje, 09:30</td>
                    <td className="px-gutter py-md font-bold">R$ 82,90</td>
                    <td className="px-gutter py-md">
                      <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded-full uppercase">Enviado</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low transition-colors">
                    <td className="px-gutter py-md font-bold text-on-surface">#9398</td>
                    <td className="px-gutter py-md">Luciana Ferreira</td>
                    <td className="px-gutter py-md text-on-surface-variant">Ontem, 18:20</td>
                    <td className="px-gutter py-md font-bold">R$ 320,00</td>
                    <td className="px-gutter py-md">
                      <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant text-[10px] font-bold rounded-full uppercase">Concluído</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <footer className="mt-auto px-gutter py-md border-t border-outline-variant/20 bg-surface/50 text-[10px] text-on-surface-variant/60 flex justify-between items-center">
          <span>© 2026 AMOR EM PEDAÇOS BQ - Sistema de Gestão Premium</span>
          <span className="uppercase tracking-widest">v2.4.0 High-End Edition</span>
        </footer>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-lg border-t border-outline-variant/20 flex justify-around items-center px-4 py-2 pb-safe shadow-lg z-50 rounded-t-xl">
        <Link href="/" className="flex flex-col items-center justify-center text-on-surface-variant p-2 transition-all hover:text-primary">
          <span className="material-symbols-outlined">home</span>
          <span className="font-label-md text-label-md">Início</span>
        </Link>
        <Link href="/admin/performance" className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1 transition-all duration-200">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-md text-label-md">Dashboard</span>
        </Link>
        <Link href="/admin/estoque" className="flex flex-col items-center justify-center text-on-surface-variant p-2 transition-all hover:text-primary">
          <span className="material-symbols-outlined">inventory_2</span>
          <span className="font-label-md text-label-md">Estoque</span>
        </Link>
      </nav>
    </div>
  );
}
