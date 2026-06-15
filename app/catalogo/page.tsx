import Link from 'next/link';

export default function Catalogo() {
  return (
    <div className="pb-32 bg-background min-h-screen">
      <header className="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30 shadow-sm">
        <div className="flex justify-between items-center px-gutter py-xs w-full max-w-screen-xl mx-auto h-16">
          <button className="material-symbols-outlined text-primary hover:bg-surface-container-high/50 transition-colors p-2 rounded-full active:scale-95 duration-150">menu</button>
          <h1 className="font-headline-md text-headline-md text-primary italic tracking-tight uppercase">AMOR EM PEDAÇOS BQ</h1>
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container overflow-hidden">
            <img alt="Profile Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbhGHkZePiV8qY4shavFaeyZ-N5Cqe1wX5KDXgWCq-Obgb-c5Ve1nYoY7juSRxJE482TcvJy6PoyVKEhThaJcNh9CucZiOkq7jJ2Lt1uqgkCMawRu9uhJVrIGZVkpi5UgMxZmqNhU-k-C_cHA46VkSgwnoFcotMsS0DubAaE5givuIn8kwcag9A2ncthOF_slrsFjps01hvju9lYFNrAS0ELbBbJoLEl83tLGi9kHR0QFPIj-Vg50ICh4vW3ycpsMbKsvTTW9FlA" />
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-container-padding pt-md">
        <section className="mb-lg">
          <div className="flex flex-col gap-sm">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Explore Nossas <span className="text-primary italic">Delícias</span></h2>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input className="w-full py-4 pl-12 pr-4 bg-surface-container-low border-b-2 border-primary-container/20 focus:border-primary focus:ring-0 transition-all rounded-t-xl font-body-lg text-on-surface placeholder:text-outline/60" placeholder="O que você deseja hoje?" type="text" />
            </div>
          </div>
        </section>

        <section className="mb-lg overflow-x-auto no-scrollbar -mx-container-padding px-container-padding">
          <div className="flex gap-xs pb-2">
            <button className="whitespace-nowrap px-6 py-2 rounded-full bg-primary-container text-on-primary-container font-label-md text-label-md shadow-sm">Tudo</button>
            <button className="whitespace-nowrap px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant font-label-md text-label-md">Bolos no Pote</button>
            <button className="whitespace-nowrap px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant font-label-md text-label-md">Doces Gourmet</button>
            <button className="whitespace-nowrap px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant font-label-md text-label-md">Kits Presente</button>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          <Link href="/produto/ninho" className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group block">
            <div className="aspect-[4/5] relative overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJN8iCNtXSn6Rk6AxLQxq6qDUnehbk-4J7CU7X-b1aaNBzfNaMV3iEO8J4fMWfLVkkqpueSl9k_1e_2tuRBbQW3JsCzJW5jvOT60PM3e2fBm42C0FP642VEIgKTxuzauSoB-Sm1tGMSjzoD-7UY2_8gtuv89N5L_7FzVAHvmp9Obe1_zoTMHjQ86LuGoMbD7gXaUFiKAydksIDWxe-DXI5n9sqphBelFJ2S27cMp-0VpZ1KOf87djQvo5khIzqvtrdc2ckL9Hizw" alt="Product" />
              <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 border border-primary-container/20">
                <span className="material-symbols-outlined text-primary text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="font-label-md text-label-md text-on-surface">4.9</span>
              </div>
            </div>
            <div className="p-sm flex flex-col gap-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Bolo de Pote Ninho com Nutella</h3>
              <p className="font-body-md text-on-surface-variant line-clamp-1">Massa fofinha, recheio cremoso e muita Nutella original.</p>
              <div className="flex justify-between items-center mt-sm">
                <span className="font-headline-md text-primary tracking-tight">R$ 24,90</span>
                <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary hover:bg-primary-container hover:text-on-primary-container transition-colors active:scale-90">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
            </div>
          </Link>

          <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
            <div className="aspect-[4/5] relative overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtNrMB_5IQZZyTCKHWaZQbbhY3s1kOXS331luvnJz7BxIHI1foI8IwCrPDpOr1d0Qe788xnYlRjJ7yZERmAT0UEQOzXi1SMKFdg9X47eDfBrEsnBMEXNJlMUB3kRmsvxDYceYRZ6F2ps6JjZc3BugGK7_k5S_wdUUQcUK1GH0fxf6dSU8jVMgjIGpky64jqGykZvUiK8UErjxisIZR6YxoCm18x3jc-2y5tobfK9trpUSjItT6anEmbKcdpgfNjI-bngKhiH66Ew" alt="Product" />
              <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 border border-primary-container/20">
                <span className="material-symbols-outlined text-primary text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="font-label-md text-label-md text-on-surface">5.0</span>
              </div>
              <div className="absolute top-4 left-4 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-md text-label-md shadow-sm uppercase tracking-wider">Favorito</div>
            </div>
            <div className="p-sm flex flex-col gap-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Brigadeiro Belga Premium</h3>
              <p className="font-body-md text-on-surface-variant line-clamp-1">Chocolate Callebaut e manteiga de primeira linha.</p>
              <div className="flex justify-between items-center mt-sm">
                <span className="font-headline-md text-primary tracking-tight">R$ 6,50 <span className="text-xs font-body-md text-outline">/ unid.</span></span>
                <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary hover:bg-primary-container hover:text-on-primary-container transition-colors active:scale-90">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl overflow-hidden border-2 border-primary-container shadow-md hover:shadow-lg transition-shadow group relative">
            <div className="aspect-[4/5] relative overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPv8dgP8mqFnTjO2lNWg04oAK0vgIX5yzUKO_-Iu-0aEwgfokHPQ-fMk6TipFYg1fc9neJ9xoH34PoO1WmbtIQJaIFfjNyXiRCQjrvjBTcvflWuytLV4ZRcUjnVPFi9jXRJY50j3MjeblHyI4fTlwPb1z3KFtrYxLNLlbdkvxw_oJG9tqKLXUrMCkudfq8tA1w5e4ypPKMufdeoVev83wHyhQiV8ltqGDcboM1ALpVjwQG8FvoT-8BcaESl--eExEi05Uxj2zsWA" alt="Product" />
              <div className="absolute top-4 right-4 bg-primary text-on-primary px-3 py-1 rounded-full font-label-md text-label-md shadow-sm">ESPECIAL</div>
            </div>
            <div className="p-sm flex flex-col gap-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Kit Presente Celebration</h3>
              <p className="font-body-md text-on-surface-variant line-clamp-1">Cesta completa para momentos inesquecíveis.</p>
              <div className="flex justify-between items-center mt-sm">
                <span className="font-headline-md text-primary tracking-tight">R$ 189,00</span>
                <button className="px-4 h-10 rounded-full border border-primary text-primary font-label-md hover:bg-primary hover:text-on-primary transition-all active:scale-95 uppercase">GIFT BOX</button>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
            <div className="aspect-[4/5] relative overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-vtendjM01wY9ZfO-ksAzDGQdKHsgWNN3HpT55YXQuz0dOk8M-GdYZGfTHTqGISL6N2lVfzlmyKb0eUaSK3KNmfQvFhA8cToHI7cpfhJGWTv-zxvT6auUA061yyx2TuBWUBtFMRA0duPee-1H-_Ifo62eQHdX4xHKJ9JlGEN6ridw8rCxSb8ncZ5LHRLQeBKWApNABeAZh6mY7aEO5GoqCOQvtfkzNmDJIX1WtgDlA6AfR6VMrLho-_R4hF9tEyirs9XlHvlDsQ" alt="Product" />
              <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 border border-primary-container/20">
                <span className="material-symbols-outlined text-primary text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="font-label-md text-label-md text-on-surface">4.8</span>
              </div>
            </div>
            <div className="p-sm flex flex-col gap-xs">
              <h3 className="font-title-lg text-title-lg text-on-surface">Mini Cake Rose Gold</h3>
              <p className="font-body-md text-on-surface-variant line-clamp-1">Personalizado para pequenas comemorações.</p>
              <div className="flex justify-between items-center mt-sm">
                <span className="font-headline-md text-primary tracking-tight">R$ 45,00</span>
                <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary hover:bg-primary-container hover:text-on-primary-container transition-colors active:scale-90">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-lg border-t border-outline-variant/20 flex justify-around items-center px-4 py-2 z-50 rounded-t-xl" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.5rem)'}}>
        <Link href="/" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary p-2">
          <span className="material-symbols-outlined">home</span>
          <span className="font-label-md text-label-md mt-1">Início</span>
        </Link>
        <Link href="/catalogo" className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>cake</span>
          <span className="font-label-md text-label-md mt-1">Catálogo</span>
        </Link>
        <Link href="/checkout" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary p-2">
          <span className="material-symbols-outlined">shopping_bag</span>
          <span className="font-label-md text-label-md mt-1">Pedidos</span>
        </Link>
        <Link href="/perfil" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary p-2">
          <span className="material-symbols-outlined">person</span>
          <span className="font-label-md text-label-md mt-1">Perfil</span>
        </Link>
      </nav>
    </div>
  );
}
