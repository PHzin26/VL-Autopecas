import Header from "@/components/header"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section id="sobre" className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img 
                src="/about-img-1.jpg" 
                alt="Interior moderno de nossa oficina de reparos automotivos" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-white tracking-tight">Sobre a VL</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Com anos de experiência no mercado automotivo, a VL Autopeças e Reparos se destaca pela excelência na qualidade dos serviços e pelo compromisso com a satisfação de seus clientes.
              </p>

              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Atendendo todo o Distrito Federal, a VL está presente em diversos setores da região, oferecendo praticidade e confiança a quem busca serviços automotivos de alto padrão. Nossa loja principal, localizada em Vicente Pires, é o ponto de referência da marca, reunindo estrutura moderna, equipe especializada e tecnologia de ponta.
              </p>

              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Trabalhamos com profissionais altamente qualificados e peças originais, garantindo o melhor desempenho, segurança e durabilidade para o seu veículo.
              </p>

              <div className="grid grid-cols-3 gap-6">
                <div className="glass-card rounded-xl p-6 text-center">
                  <div className="text-3xl font-light text-white mb-2">8+</div>
                  <div className="text-sm text-muted-foreground">Anos de Experiência</div>
                </div>
                <div className="glass-card rounded-xl p-6 text-center">
                  <div className="text-3xl font-light text-white mb-2">5.000+</div>
                  <div className="text-sm text-muted-foreground">Clientes Satisfeitos</div>
                </div>
                <div className="glass-card rounded-xl p-6 text-center">
                  <div className="text-3xl font-light text-white mb-2">6.000+</div>
                  <div className="text-sm text-muted-foreground">Veículos Reparados</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="visao" className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-white tracking-tight">Nossa Visão</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Na VL Autopeças e Reparos, acreditamos no poder da inovação para transformar o setor automotivo, priorizando soluções sustentáveis e eficientes que atendam às necessidades modernas dos motoristas.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Nosso compromisso vai além dos reparos: construímos parcerias duradouras com clientes, fornecedores e comunidades, promovendo valores como integridade, excelência e responsabilidade ambiental em todas as operações.
              </p>

              <div className="grid grid-cols-3 gap-6">
                <div className="glass-card rounded-xl p-6 text-center">
                  <div className="text-3xl font-light text-white mb-2">20+</div>
                  <div className="text-sm text-muted-foreground">Inovações Implementadas</div>
                </div>
                <div className="glass-card rounded-xl p-6 text-center">
                  <div className="text-3xl font-light text-white mb-2">2.000+</div>
                  <div className="text-sm text-muted-foreground">Parceiros Ativos</div>
                </div>
                <div className="glass-card rounded-xl p-6 text-center">
                  <div className="text-3xl font-light text-white mb-2">100+</div>
                  <div className="text-sm text-muted-foreground">Projetos Sustentáveis</div>
                </div>
              </div>
            </div>

            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img 
                src="/about-img-2.jpg" 
                alt="Interior moderno de nossa oficina de reparos automotivos" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}
