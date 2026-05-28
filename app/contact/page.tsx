import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen">
    <Header />

    <section id="contato" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-white tracking-tight">Entre em Contato</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Estamos prontos para atender você e cuidar do seu veículo
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glass-card rounded-2xl p-8">
            <form className="space-y-6">
              <div>
                <Input
                  placeholder="Seu nome"
                  className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Seu e-mail"
                  className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground"
                  />
              </div>
              <div>
                <Input
                  type="tel"
                  placeholder="Seu telefone"
                  className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground"
                  />
              </div>
              <div>
                <Textarea
                  placeholder="Sua mensagem"
                  rows={5}
                  className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground resize-none"
                  />
              </div>
              <Button className="w-full bg-white text-black hover:bg-white/90">Enviar Mensagem</Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-light text-white mb-2">Endereço</h3>
                <p className="text-muted-foreground">
                  Rua das Autopeças, 123
                  <br />
                  Centro, São Paulo - SP
                  <br />
                  CEP: 01234-567
                </p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-light text-white mb-2">Telefone</h3>
                <p className="text-muted-foreground">
                  (11) 98765-4321
                  <br />
                  (11) 3456-7890
                </p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-light text-white mb-2">E-mail</h3>
                <p className="text-muted-foreground">
                  contato@vlautopecas.com.br
                  <br />
                  vendas@vlautopecas.com.br
                </p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-light text-white mb-2">Horário</h3>
                <p className="text-muted-foreground">
                  Segunda a Sexta: 8h às 18h
                  <br />
                  Sábado: 8h às 13h
                  <br />
                  Domingo: Fechado
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <Footer />
    </div>
  )
}
