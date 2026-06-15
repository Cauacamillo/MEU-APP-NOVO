import Link from 'next/link';

export default function Checkout() {
  return (
    <div className="pb-32 bg-background min-h-screen">
      <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30 shadow-sm">
        <div className="flex justify-between items-center px-gutter py-xs w-full max-w-screen-xl mx-auto">
          <Link href="/catalogo" className="p-2 hover:bg-surface-container-high/50 transition-colors rounded-full active:scale-95 duration-150">
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </Link>
          <h1 className="font-headline-md text-headline-md-mobile text-primary italic tracking-tight">AMOR EM PEDAÇOS BQ</h1>
          <div className="w-10 h-10 rounded-full border border-primary/20 p-0.5 overflow-hidden">
            <img alt="Profile" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWMUPe2vSabrA6CsVcQ_Kdhjbs0A8s2hxNPM81G4F8C5B3BzCqvZtOVO1PtugTSIDzGkJTypd1r3Jvn6xha1vBtRnjmi_R8h7fPi9LV76X4FP4Qs9m2VdvsswXOYZ85QSf4O5_7XSafctoXLhVWN77T25g4ZVlcnD9XRr0hxdGgtd0ELstxLflrafFl_bc42AwgonTOcqVR7vpuBlX8NqWhDcEX90P2cVYr_tuFTZzO36Nwdm1FJEnI4DdsGAOCk2V00Lx5M60TA" />
          </div>
        </div>
      </header>

      <main className="max-w-screen-md mx-auto px-container-padding py-lg">
        {/* Cart Items */}
        <section className="mb-xl">
          <div className="flex items-center justify-between mb-sm">
            <h2 className="font-headline-md text-headline-md-mobile text-on-surface">Minha Cesta</h2>
            <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">2 itens</span>
          </div>
          <div className="space-y-sm">
            <div className="flex gap-sm p-sm bg-surface-container-low rounded-xl border border-secondary-container/30">
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDL7TPy8a2eLo4gGcfn_oaXKuRWCi8LcFDoKrHt7PI1-at2oJn-YA0Uf6smIaRlhpQ_F0U-qtZ2WowcV2_SG_aH1ErdmWf59BArIpZfZ4EXNkUStibB1oe3vC1ttrocDVt04vDpLQyqP5rG-K_8hllM-wzkNxEqMNga2pZrciSmvBnEC9usg8M_TC3j_c9ybvR7c8oI4qtsONlYeQ0u6fLKFWEgt00BHMnIC6eTL6LGxvCuB3eKX-3drZnD78JS_k-qgTsHwU3Phw" alt="Red Velvet" />
              </div>
              <div className="flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-title-lg text-title-lg text-on-surface">Red Velvet Especial</h3>
                    <button className="text-on-surface-variant hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">Fatia individual • Recheio de Cream Cheese</p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-xs bg-surface-container-highest rounded-full px-xs py-0.5">
                    <button className="w-6 h-6 flex items-center justify-center text-primary active:scale-90">-</button>
                    <span className="font-label-md text-label-md px-2">01</span>
                    <button className="w-6 h-6 flex items-center justify-center text-primary active:scale-90">+</button>
                  </div>
                  <span className="font-title-lg text-title-lg text-primary">R$ 24,90</span>
                </div>
              </div>
            </div>

            <div className="flex gap-sm p-sm bg-surface-container-low rounded-xl border border-secondary-container/30">
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkU4ojvXHqisnXu3tZCxdmR3T7eQbu0K4dR7lj0h4Ta1DnpqB3OtJxGQG8dQLP_oBG6OgxlcTuCoT23FzZk0PCRP-78fKFqHhgbLottml3GleIlkd_3NXqhdcD0_WMCiHCyb1OUl1nBHDC9DEIToXSRd4Nozcf7T5U7IG2fIhUxvnpiIgkSUsetZtcZF7iC4j05Qbe7_eXxucIPbOPBvVgtrMxCUGXDL1MQ3b4o73ei8-dQP29xxa-lqlDcIqw8MhJ4x_i9WXjig" alt="Brigadeiros" />
              </div>
              <div className="flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-title-lg text-title-lg text-on-surface">Caixa Presente Brigadeiros</h3>
                    <button className="text-on-surface-variant hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">6 unidades • Sabores Variados</p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-xs bg-surface-container-highest rounded-full px-xs py-0.5">
                    <button className="w-6 h-6 flex items-center justify-center text-primary active:scale-90">-</button>
                    <span className="font-label-md text-label-md px-2">01</span>
                    <button className="w-6 h-6 flex items-center justify-center text-primary active:scale-90">+</button>
                  </div>
                  <span className="font-title-lg text-title-lg text-primary">R$ 38,00</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Loyalty Points */}
        <section className="mb-xl p-md bg-secondary-container/20 rounded-2xl border border-secondary-container/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <div className="bg-primary-container p-2 rounded-full">
                <span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>stars</span>
              </div>
              <div>
                <h4 className="font-title-lg text-title-lg text-on-surface leading-tight">Fidelidade</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Usar 500 pontos por R$ 5,00 de desconto</p>
              </div>
            </div>
            <div className="relative inline-block w-12 h-6 transition duration-200 ease-in">
              <input type="checkbox" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-transparent appearance-none cursor-pointer z-10 transition-all duration-300 right-6 outline-none" id="loyalty-toggle" />
              <label htmlFor="loyalty-toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-surface-container-highest cursor-pointer transition-colors duration-300"></label>
            </div>
          </div>
        </section>

        {/* Delivery Scheduling */}
        <section className="mb-xl space-y-md">
          <h2 className="font-headline-md text-headline-md-mobile text-on-surface">Agendamento de Entrega</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Data da Entrega</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-0 bottom-2 text-primary-container">calendar_today</span>
                <input type="date" defaultValue="2024-05-24" className="input-underline w-full pl-8 pb-2 font-body-lg text-body-lg focus:ring-0 outline-none" />
              </div>
            </div>
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Horário Previsto</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-0 bottom-2 text-primary-container">schedule</span>
                <select className="input-underline w-full pl-8 pb-2 font-body-lg text-body-lg appearance-none focus:ring-0 outline-none">
                  <option>14:00 - 15:00</option>
                  <option>15:00 - 16:00</option>
                  <option>16:00 - 17:00</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="mb-xl">
          <h2 className="font-headline-md text-headline-md-mobile text-on-surface mb-md">Forma de Pagamento</h2>
          <div className="flex flex-col gap-sm">
            <label className="flex items-center justify-between p-md border border-outline-variant/30 rounded-xl cursor-pointer hover:bg-surface-container-low transition-all">
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#32BCAD]/10 text-[#32BCAD]">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <span className="font-title-lg text-title-lg text-on-surface">Pix (5% de desconto)</span>
              </div>
              <input type="radio" name="payment" className="w-5 h-5 text-primary border-outline focus:ring-primary" defaultChecked />
            </label>
            <label className="flex items-center justify-between p-md border border-outline-variant/30 rounded-xl cursor-pointer hover:bg-surface-container-low transition-all">
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary-container/30 text-secondary">
                  <span className="material-symbols-outlined">credit_card</span>
                </div>
                <span className="font-title-lg text-title-lg text-on-surface">Cartão de Crédito</span>
              </div>
              <input type="radio" name="payment" className="w-5 h-5 text-primary border-outline focus:ring-primary" />
            </label>
            <label className="flex items-center justify-between p-md border border-outline-variant/30 rounded-xl cursor-pointer hover:bg-surface-container-low transition-all">
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-on-background/5 text-on-background">
                  <span className="material-symbols-outlined">contactless</span>
                </div>
                <span className="font-title-lg text-title-lg text-on-surface">Apple Pay</span>
              </div>
              <input type="radio" name="payment" className="w-5 h-5 text-primary border-outline focus:ring-primary" />
            </label>
          </div>
        </section>

        {/* Order Summary */}
        <section className="bg-surface-container rounded-2xl p-md border border-outline-variant/20 mb-20">
          <h3 className="font-label-md text-label-md text-on-surface-variant uppercase mb-sm tracking-widest">Resumo do Pedido</h3>
          <div className="space-y-xs font-body-md text-body-md text-on-surface-variant">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>R$ 62,90</span>
            </div>
            <div className="flex justify-between">
              <span>Entrega</span>
              <span>R$ 12,00</span>
            </div>
            <div className="flex justify-between text-secondary">
              <span>Desconto Pix</span>
              <span>- R$ 3,15</span>
            </div>
            <div className="pt-sm mt-sm border-t border-outline-variant/30 flex justify-between items-center">
              <span className="font-title-lg text-title-lg text-on-surface">Total</span>
              <span className="font-headline-md text-headline-md-mobile text-primary-container">R$ 71,75</span>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full z-50">
        <div className="max-w-screen-md mx-auto px-container-padding pb-xs pt-xs bg-surface/90 backdrop-blur-lg">
          <button className="w-full py-4 bg-primary-container text-on-primary-container rounded-full font-label-md text-label-md uppercase tracking-[0.2em] shadow-lg active:scale-95 duration-200 hover:brightness-105 transition-all mb-4 flex items-center justify-center gap-sm">
            <span>Finalizar Pedido</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
        <nav className="bg-surface/90 backdrop-blur-lg border-t border-outline-variant/20 w-full flex justify-around items-center px-4 py-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.03)]" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.5rem)'}}>
          <Link href="/" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
            <span className="material-symbols-outlined">home</span>
            <span className="font-label-md text-label-md">Início</span>
          </Link>
          <Link href="/catalogo" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
            <span className="material-symbols-outlined">cake</span>
            <span className="font-label-md text-label-md">Catálogo</span>
          </Link>
          <Link href="/checkout" className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1 active:scale-90 duration-200">
            <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>shopping_bag</span>
            <span className="font-label-md text-label-md">Pedidos</span>
          </Link>
          <Link href="/perfil" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-all">
            <span className="material-symbols-outlined">person</span>
            <span className="font-label-md text-label-md">Perfil</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
