export function AboutSection() {
  return (
    <section id="sobre" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[500px] rounded-2xl overflow-hidden">
            <img src="/modern-auto-repair-shop-interior-with-professional.jpg" alt="Nossa oficina" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Sobre a VL</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Com anos de experiência no mercado automotivo, a VL Autopeças e Reparos se destaca pela qualidade
              excepcional dos serviços prestados e pelo compromisso com a satisfação dos clientes.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Nossa equipe de profissionais altamente qualificados utiliza tecnologia de ponta e peças originais para
              garantir o melhor desempenho e durabilidade do seu veículo.
            </p>

            <div className="grid grid-cols-3 gap-6">
              <div className="glass-card rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2"></div>
                <div className="text-sm text-muted-foreground"></div>
              </div>
              <div className="glass-card rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2"></div>
                <div className="text-sm text-muted-foreground"></div>
              </div>
              <div className="glass-card rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2"></div>
                <div className="text-sm text-muted-foreground"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
