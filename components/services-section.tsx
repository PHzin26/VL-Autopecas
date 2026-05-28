import { Wrench, Cog, Gauge, Shield } from "lucide-react"

const services = [
  {
    icon: Wrench,
    title: "Manutenção Preventiva",
    description: "Serviços completos de manutenção para manter seu veículo em perfeito estado.",
  },
  {
    icon: Cog,
    title: "Peças Originais",
    description: "Amplo catálogo de peças automotivas originais e certificadas.",
  },
  {
    icon: Gauge,
    title: "Diagnóstico Computadorizado",
    description: "Tecnologia de ponta para identificar problemas com precisão.",
  },
  {
    icon: Shield,
    title: "Garantia Estendida",
    description: "Todos os serviços com garantia e suporte técnico especializado.",
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-white tracking-tight">Nossos Serviços</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Soluções completas para todas as necessidades do seu veículo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="glass-card rounded-2xl p-8 transition-all duration-300 cursor-pointer">
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-light mb-3 text-white">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
