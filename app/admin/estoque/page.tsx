import Link from 'next/link';

export default function Estoque() {
  return (
    <div className="bg-background text-on-background min-h-screen pb-24">
      {/* Top AppBar */}
      <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30 shadow-sm">
        <div className="flex justify-between items-center px-gutter py-xs w-full max-w-screen-xl mx-auto h-16">
          <Link href="/admin/performance" className="p-2 text-primary">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <h1 className="font-headline-md text-headline-md-mobile text-primary italic font-bold">AMOR EM PEDAÇOS BQ</h1>
          <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container overflow-hidden border border-primary-container">
            <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzN_k71ZcQRUzZvcHxJJmOZBA3J06VCnQfWmNFvR5qhLKwg4RNAzQ-DJjEAzOUqbs0gL8X0sFDt5zqLKm_6b1GlKjrCcJ-SjulvNcU59P9Y6DUdet7OqzgKg_yEnqGpB2mt2yQFwfwkmiZfYIwM0d79BqXKlDAICHvwA3qRnfKq4gg_-wVgeFizM1RRgmh_RV5vC559h4Uh0KZ12bk3AYI37fug5xgxGbp2HZoIq_Ldlk6h7fEcH-D-yEeLgngtn8g4GIL_zNRpw" />
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-gutter py-lg space-y-lg">
        {/* Header Section */}
        <section className="space-y-base">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface">Gestão de Estoque Inteligente</h2>
              <p className="font-body-md text-on-surface-variant">Painel do Franqueado • Unidade Barbacena</p>
            </div>
            <div className="hidden md:flex space-x-sm">
              <button className="px-md py-xs border-2 border-primary-container font-label-md text-label-md text-primary tracking-widest uppercase hover:bg-primary-container hover:text-on-primary-container transition-all">
                Nova Requisição
              </button>
            </div>
          </div>
        </section>

        {/* Alerts Section (Bento Style) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-sm">
          <div className="md:col-span-2 glass-card rounded-xl p-md flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-md border-l-4 border-error">
            <div className="bg-error-container p-sm rounded-full text-error shrink-0">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <div>
              <h3 className="font-title-lg text-on-surface">Alerta Crítico: Embalagens</h3>
              <p className="font-body-md text-on-surface-variant">Nível de estoque abaixo de 10%. A reposição via IA falhou devido a atraso no fornecedor.</p>
            </div>
            <button className="sm:ml-auto text-primary font-label-md underline shrink-0">Resolver</button>
          </div>
          
          <div className="glass-card rounded-xl p-md flex flex-col justify-center items-center text-center space-y-xs bg-primary-container/10">
            <span className="material-symbols-outlined text-primary text-4xl">auto_awesome</span>
            <p className="font-label-md text-primary uppercase tracking-tighter">Status da IA</p>
            <p className="font-title-lg text-on-surface">Ativa &amp; Monitorando</p>
          </div>
        </section>

        {/* Inventory List */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {/* Card 1: Leite Condensado */}
          <div className="glass-card rounded-xl overflow-hidden group hover:shadow-lg transition-all border border-outline-variant/20">
            <div className="h-32 bg-surface-container-highest relative">
              <img className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKi2MAYCYE28jGe405QYRHWStN-bxkLGpXYoz5LLFb1diDU-o9DHOlC4nBi-SCNV5NG7s81xLYJsbDFp9AoIqoSoi4oG193fIGOJ33Qcx2GHyx1LQTwSzbDrHbOLAiJHEzraSzUSAlI0WFNdfs56dK7M7dGWcORyq19ztNn1s29jj7NCCfLkD_D5j2LNYP8q6JVVvRmD2iYnWtznGQvumv8smMwKzJntheekpxw16ChBJ8tlp8E6uV9RJjPj3RWHKg4Cj_76KBZw" alt="Leite Condensado" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-sm left-sm right-sm flex justify-between items-end">
                <span className="font-display-lg text-white text-xl">Leite Condensado</span>
                <span className="bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">bolt</span> IA Ativa
                </span>
              </div>
            </div>
            <div className="p-md space-y-sm">
              <div className="flex justify-between font-label-md text-on-surface-variant">
                <span>Nível Atual</span>
                <span>85% (120 Un.)</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-primary-container w-[85%] rounded-full"></div>
              </div>
              <div className="pt-xs flex justify-between items-center">
                <p className="text-[10px] text-on-surface-variant italic">Próximo pedido: Amanhã às 08:00</p>
                <button className="material-symbols-outlined text-primary hover:scale-110 transition-transform">edit_note</button>
              </div>
            </div>
          </div>

          {/* Card 2: Nutella */}
          <div className="glass-card rounded-xl overflow-hidden group hover:shadow-lg transition-all border border-outline-variant/20">
            <div className="h-32 bg-surface-container-highest relative">
              <img className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2ppzx2CnAKiQrcs_T6b4Zbk1qgpyYk7JxtiWEXv3lF2z8FwJUR_Jh8zBT1l37hCe3X8M1_WhUvcdoS3WVS31VKwLGt6AgpPz3Mawmk7ZJ5KbRtgMElo1LWETID6PcMe-Sk52VqIyVLpucdIRfOwd_9X-Xtrqu9rmbFvHaQkA1kIzzpSFvrQzP7Nd3KlkQUpi56TwIhPJOuJ3z-mA626iFfighahxAsyh5GflUHVzkfK3_Pe7s8QsovT2XjKrEs8oeENzz7QbdWA" alt="Nutella" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-sm left-sm right-sm flex justify-between items-end">
                <span className="font-display-lg text-white text-xl">Nutella</span>
                <span className="bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">bolt</span> IA Ativa
                </span>
              </div>
            </div>
            <div className="p-md space-y-sm">
              <div className="flex justify-between font-label-md text-on-surface-variant">
                <span>Nível Atual</span>
                <span>42% (15kg)</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-primary-container w-[42%] rounded-full"></div>
              </div>
              <div className="pt-xs flex justify-between items-center">
                <p className="text-[10px] text-on-surface-variant italic">IA previu pico de demanda no fim de semana</p>
                <button className="material-symbols-outlined text-primary hover:scale-110 transition-transform">edit_note</button>
              </div>
            </div>
          </div>

          {/* Card 3: Embalagens */}
          <div className="glass-card rounded-xl overflow-hidden group hover:shadow-lg transition-all border border-error/20 bg-error/5">
            <div className="h-32 bg-surface-container-highest relative">
              <img className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlAnut4P8HS2XfTg17N2lzufxD5JptElfDZLjoLRRcZU7sVFyAfmZVzy_r0dUx-QZPjgkbwo_QpttkhKRur5Ec1iXzAmIZEt0VmrueJP8uO0N774eEOpfAyIVXyVMNaxjnoAGr8QaI87PoFJQeq0WfNrNXsDC7CWS6LvQV4gB5iiDznwsbfJZt3vJx1lNu8gUyXswp_LzOtcW2ZpZDgLk8eMwFP5zyPP7jx-VKQSPUU1HIOH6HXvscgTzlZ56ypBE85VsBuEm7sw" alt="Embalagens" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-sm left-sm right-sm flex justify-between items-end">
                <span className="font-display-lg text-white text-xl">Embalagens</span>
                <span className="bg-error text-white px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">error</span> Crítico
                </span>
              </div>
            </div>
            <div className="p-md space-y-sm">
              <div className="flex justify-between font-label-md text-error">
                <span>Nível Atual</span>
                <span>08% (200 Un.)</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-error w-[8%] rounded-full"></div>
              </div>
              <div className="pt-xs flex justify-between items-center">
                <button className="bg-primary-container text-on-primary-container w-full py-2 text-[12px] font-bold rounded-lg uppercase tracking-widest hover:brightness-110 shadow-sm">Pedir Agora</button>
              </div>
            </div>
          </div>
        </section>

        {/* Order History */}
        <section className="glass-card rounded-xl p-md lg:p-lg space-y-md">
          <div className="flex items-center justify-between border-b border-outline-variant/30 pb-sm">
            <h3 className="font-headline-md text-on-surface">Histórico de Pedidos (Master Franqueadora)</h3>
            <span className="material-symbols-outlined text-primary-container cursor-pointer">history</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="font-label-md text-on-surface-variant border-b border-outline-variant/10">
                  <th className="py-sm px-2">ID</th>
                  <th className="py-sm px-2">Data</th>
                  <th className="py-sm px-2">Itens Principais</th>
                  <th className="py-sm px-2">Valor</th>
                  <th className="py-sm px-2">Status</th>
                  <th className="py-sm px-2"></th>
                </tr>
              </thead>
              <tbody className="font-body-md text-on-surface">
                <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors">
                  <td className="py-md px-2 font-bold">#AM-9482</td>
                  <td className="py-md px-2">12/10/2023</td>
                  <td className="py-md px-2">Nutella (20kg), Granulado Belga</td>
                  <td className="py-md px-2">R$ 1.240,00</td>
                  <td className="py-md px-2">
                    <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold uppercase">Entregue</span>
                  </td>
                  <td className="py-md px-2 text-right"><span className="material-symbols-outlined text-primary cursor-pointer">download</span></td>
                </tr>
                <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors">
                  <td className="py-md px-2 font-bold">#AM-9501</td>
                  <td className="py-md px-2">18/10/2023</td>
                  <td className="py-md px-2">Caixas P, M, G (Sortido)</td>
                  <td className="py-md px-2">R$ 890,50</td>
                  <td className="py-md px-2">
                    <span className="bg-primary/20 text-on-primary-container px-3 py-1 rounded-full text-xs font-bold uppercase">A Caminho</span>
                  </td>
                  <td className="py-md px-2 text-right"><span className="material-symbols-outlined text-primary cursor-pointer">visibility</span></td>
                </tr>
                <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors">
                  <td className="py-md px-2 font-bold">#AM-9512</td>
                  <td className="py-md px-2">Ontem</td>
                  <td className="py-md px-2">IA: Leite Condensado (Auto)</td>
                  <td className="py-md px-2">R$ 450,00</td>
                  <td className="py-md px-2">
                    <span className="bg-surface-container-highest text-on-surface-variant px-3 py-1 rounded-full text-xs font-bold uppercase">Processando</span>
                  </td>
                  <td className="py-md px-2 text-right"><span className="material-symbols-outlined text-primary cursor-pointer">visibility</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="pt-sm text-center">
            <button className="font-label-md text-primary hover:underline">Ver Histórico Completo</button>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-lg border-t border-outline-variant/20 flex justify-around items-center px-4 py-2 shadow-lg z-50 rounded-t-xl" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.5rem)'}}>
        <Link href="/" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
          <span className="material-symbols-outlined">home</span>
          <span className="font-label-md text-label-md">Início</span>
        </Link>
        <Link href="/admin/performance" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-md text-label-md">Dashboard</span>
        </Link>
        <Link href="/admin/estoque" className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>inventory_2</span>
          <span className="font-label-md text-label-md">Estoque</span>
        </Link>
      </nav>
    </div>
  );
}
