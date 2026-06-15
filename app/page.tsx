import Link from 'next/link';

export default function Home() {
  return (
    <div className="pb-24">
      {/* TopAppBar */}
      <header className="bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30 dark:border-outline/20 shadow-sm dark:shadow-none">
        <div className="flex justify-between items-center px-gutter py-xs w-full max-w-screen-xl mx-auto h-16">
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined text-primary hover:bg-surface-container-high/50 transition-colors p-2 rounded-full active:scale-95 duration-150">
              menu
            </button>
          </div>
          <div className="flex items-center gap-2">
            <h1 className="font-headline-md text-headline-md text-primary italic tracking-tight uppercase">AMOR EM PEDAÇOS BQ</h1>
          </div>
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full border border-primary/20 overflow-hidden active:scale-95 duration-150">
              <img alt="Avatar de Usuário" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgLdIEXKtncpZooUW69p6Wd1s1b-XAtGfgeH9BzADvJRYDiYTn1Y6ncFOuoKBlOLJQEPbhFsXwpVfX60hVmQ7OdYKoaZPPwcFFmuESc1-Gep3ScVsKEwozyv2OJNyUhd9sSvjg0zWdrSH9z1DBIkDpyo3ykUFOVjG41DODTeP_fhvc48CutFR1hzFQ_7S7SY_o3W1Nr-HlJvU9KVrO9ITfcBi_KZVQ69gKAOjq-S2dGYSmQM2WrfHcUPhUCUW9umZuQvnlc9ryKA" />
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-screen-xl mx-auto">
        {/* Hero Banner */}
        <section className="px-container-padding pt-md pb-lg">
          <div className="relative w-full h-[420px] rounded-xl overflow-hidden shadow-sm group">
            <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuB45t1hsnZtUStmQXzvFVpgQTCZGs8HXFj6D11fsIGa74a9Xs5pRsctZ1zMdn2b8VLXtyeryfwElpdnKYEkpR6WVaTFEAhiasNugtuNnpX_OpOItinVkYX0jf0RZY-BgjUQLdCQa5QRC1G6Ohq5MZkC7oQknUfrynyMLwQsqxzz9uNFQkz1sd-ziEgAuPz_iMrlL7GL_0GyzOH4IeTX7Q5ZPwOLRViLsA9_gIZckuY16UiwE_KVtRBX7SCBObUDRl8mlTcEZxMw" alt="Hero" />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 via-transparent to-transparent flex flex-col justify-end p-8">
              <span className="font-label-md text-label-md text-secondary-fixed uppercase tracking-widest mb-2">Coleção de Dia das Mães</span>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-white mb-4 italic">Presenteie com o <br/>sabor do amor</h1>
              <Link href="/catalogo">
                <button className="bg-white border border-primary-container text-on-primary-container font-label-md text-label-md py-3 px-8 rounded-full w-fit hover:bg-primary-container hover:text-white transition-all duration-300">
                  VER CATÁLOGO
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="pb-lg">
          <div className="px-container-padding flex justify-between items-end mb-sm">
            <h2 className="font-headline-md text-headline-md text-on-surface">Explorar Categorias</h2>
          </div>
          <div className="flex overflow-x-auto hide-scrollbar gap-gutter px-container-padding">
            {[
              { icon: 'cake', label: 'Bolos', active: true },
              { icon: 'cookie', label: 'Doces' },
              { icon: 'feature_search', label: 'Presentes' },
              { icon: 'auto_awesome', label: 'Sazonais' },
              { icon: 'favorite', label: 'Favoritos' },
            ].map((cat, i) => (
              <div key={i} className="flex flex-col items-center gap-2 min-w-[80px] group cursor-pointer">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${cat.active ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined text-3xl">{cat.icon}</span>
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant">{cat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended */}
        <section className="pb-lg luxury-gradient py-lg">
          <div className="px-container-padding flex items-center justify-between mb-sm">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface">Recomendados para Você</h2>
              <p className="font-label-md text-label-md text-on-surface-variant opacity-70">Curadoria exclusiva baseada no seu gosto</p>
            </div>
            <span className="material-symbols-outlined text-primary-container">auto_awesome</span>
          </div>
          <div className="flex overflow-x-auto hide-scrollbar gap-gutter px-container-padding">
            <div className="min-w-[200px] bg-white rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm flex-shrink-0 group">
              <div className="relative h-48 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyf51EuclymX_B5RcymI6YypsezV15yH21PYPc1ssz6O0EDf1ivtynVjpm1-A2QJTE2hwpiVKf46Zbn0FnqwSsXR6EasV8_h8qJPkLw54IlPkNvUIjVVg_rrCn7fI9VctDetzZ_uQfP0_YrKfpLtm5M7vKnCDGUCGEdy5_Gp_Pknf2aHg7jvry-4x4eXB0QKe19Dj8_rjBTiRr0WT0Q9fmUiTUXOMLhY6k-8Q49mIdIsQrzEY6iE6G8sAOOhR3e7cfIgjowpgCEQ" alt="Product" />
                <div className="absolute top-2 right-2 glass-card rounded-full p-1.5 shadow-sm">
                  <span className="material-symbols-outlined text-sm text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-title-lg text-title-lg text-on-surface mb-1">Ninho com Nutella</h3>
                <div className="flex justify-between items-center">
                  <span className="font-body-md text-body-md text-primary font-bold">R$ 28,00</span>
                  <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">add_circle</button>
                </div>
              </div>
            </div>
            
            <Link href="/produto/red-velvet" className="min-w-[200px] bg-white rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm flex-shrink-0 group block">
              <div className="relative h-48 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxsP5A9ni1OZiBfT9Fg4kE7MPIlgZN47HJsyDwW5_1AvVCE_SCKLDQ4_pYmmu2N6Wv7yREKca1FOwWqOu0jevnHrNKc1h04JNAsWsAB3efZKD_O0vzcEOlsIHV1ARJFvWLgoj_gaOBfLi4vByPrwiW6g7ChU6L50E0rcTb_JpL8oioaG206ct1SCyLv50-N9TBJk-dkaZ6T13fsd3Eju8eL5DWMHuzsG6mdNvKaSNJl_7UHQPViftG61d5ItPOX_zpqQ-ly_aK_w" alt="Product" />
              </div>
              <div className="p-4">
                <h3 className="font-title-lg text-title-lg text-on-surface mb-1">Red Velvet</h3>
                <div className="flex justify-between items-center">
                  <span className="font-body-md text-body-md text-primary font-bold">R$ 32,00</span>
                  <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">add_circle</button>
                </div>
              </div>
            </Link>

            <div className="min-w-[200px] bg-white rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm flex-shrink-0 group">
              <div className="relative h-48 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvQkkswZo1JuWN_d5A-nVxrsi-MiuNInA-Nz33VNUJ-aia8UTGNQEjC-qDO_JY7o7i-224m44cakEGh2FfA72XXwOwLahFdZVauTXH0zRTCu1zHVCbFzNUPrIE1929v7xQlgnbI_8ppZ50pUlNfKJebSrRiNSUYq1l4W62g4YaJQkiFfEETBgUDgSM3kgQ8qDiFcsGm3mSOUGfYRcSXicqCttshuXDn6JAhaInM9Z-G-FOp7Gtdj8UKRzq6SZv9s_S7Pbg8aPftg" alt="Product" />
              </div>
              <div className="p-4">
                <h3 className="font-title-lg text-title-lg text-on-surface mb-1">Limão Siciliano</h3>
                <div className="flex justify-between items-center">
                  <span className="font-body-md text-body-md text-primary font-bold">R$ 26,00</span>
                  <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">add_circle</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bestsellers Section */}
        <section className="px-container-padding py-lg">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-md">Mais Vendidos</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2 group cursor-pointer">
              <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-sm relative">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxQ5IePdbQ8-Zn8LzZAaBf7xkjIU3bqSPXS3SPV6TYTJadULFoRysNcNa-tpfVn8tK5ybS4PlW_peO6BMpin3Ozsz0ZTMy2obkN2GvYq0WMtu_lsdwBnDjXCs560mg9X2cQjbUSw-6JRz7pWpIUaZb0dGQBvdJHwK4qseesS1NQBBJYBOyv7T1QbIPlaikCMXx2FapOWEIACfEkmyxP47_u0C1MhZAzsYQwX43ckh1F0s2bI_xyHh5Hm5g_wYT8ik9vCg3snSHwA" alt="Bestseller" />
                <div className="absolute top-2 left-2 bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full font-label-md text-[10px] tracking-wider uppercase">
                  Premium
                </div>
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant opacity-60">BOLOS</p>
                <h3 className="font-title-lg text-title-lg text-on-surface leading-tight">Bolo Trufado Gold</h3>
                <span className="font-body-md text-body-md text-on-surface-variant">R$ 145,00</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 group cursor-pointer">
              <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-sm relative">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEuGVBJRvRUL14ar5Hf_Bo9QouEuvcpm_6MawvDLQB8bRB9MS8UezkogGL3bAbUFS82z48XoAsbzaRey3f9M3Tb_KVJ2lmrBCyO3kZyhYlSSymmDuOsi21m72Xv5evE5Yy8QFO8Blr9ScfKKD-qm_Kt0WpQmxowemhBdYsLWBsoIM7GF2Dhcg0Rlmf2-nV74VQFFOQjQMR7wdYxUifkqY0xaq4mEzu7ELgsEeqp-e3tZ4C1NrWSlHPzU8HMajroi361k8rTKEYLw" alt="Bestseller" />
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant opacity-60">DOCES</p>
                <h3 className="font-title-lg text-title-lg text-on-surface leading-tight">Box de Macarons Art</h3>
                <span className="font-body-md text-body-md text-on-surface-variant">R$ 68,00</span>
              </div>
            </div>

            <div className="col-span-2 mt-2 bg-secondary-container/20 border border-secondary-container p-4 rounded-xl flex items-center gap-4 group hover:bg-secondary-container/30 transition-colors">
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkXvozXS3Na0FupGn403CCZgG4lJbr_fXqvOV3rqDvYv76inX1f61TiENorZSpfpkZkSj-qsTW8kWWsJrk_VIzus3PcSOhiudiPwLErmw-rnGhoJ5zwVY9rl7tLa3bxm11LIGVQXNkl2z2NzvfRAbVs1sofblVQ4NaGNaZzS2zIgQyM1a-ibfKxL-1N9EW4u_gev_fmXLUoGpaMvMRSlnfVR_hsDHfKCx9DVO_fuVik_aTdc8lHUePBuyNxp59mOLIMwaHqNq7-A" alt="Bestseller" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <h3 className="font-title-lg text-title-lg text-on-surface">Fatia Suprema de Chocolate</h3>
                  <span className="material-symbols-outlined text-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>workspace_premium</span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-1">Nossa receita secreta com chocolate 70% belga.</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-body-lg text-body-lg text-primary font-bold">R$ 18,90</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 w-full bg-surface/90 dark:bg-surface-container-lowest/90 backdrop-blur-lg border-t border-outline-variant/20 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] flex justify-around items-center px-4 py-2 z-50 rounded-t-xl" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.5rem)'}}>
        <Link href="/" className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
          <span className="font-label-md text-label-md">Início</span>
        </Link>
        <Link href="/catalogo" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary p-2">
          <span className="material-symbols-outlined">cake</span>
          <span className="font-label-md text-label-md">Catálogo</span>
        </Link>
        <Link href="/checkout" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary p-2">
          <span className="material-symbols-outlined">shopping_bag</span>
          <span className="font-label-md text-label-md">Pedidos</span>
        </Link>
        <Link href="/perfil" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary p-2">
          <span className="material-symbols-outlined">person</span>
          <span className="font-label-md text-label-md">Perfil</span>
        </Link>
      </nav>
    </div>
  );
}
