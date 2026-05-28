import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Wrench, Package, Settings, Car } from "lucide-react"

export default function OrcamentoPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section className="px-6 py-16 text-center">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-5xl font-light tracking-tight text-white md:text-6xl">
              Solicite seu <span className="text-gradient font-normal">Orçamento</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-gray-400">
              Preencha o formulário abaixo e nossa equipe entrará em contato com um orçamento personalizado para suas
              necessidades
            </p>
          </div>
        </section>

        {/* Form Section */}
        <section className="px-6 py-12">
          <div className="mx-auto max-w-3xl">
            <div className="glass-card rounded-2xl p-8 md:p-12">
              <form className="space-y-8">
                {/* Personal Information */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-light text-white">Informações Pessoais</h2>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-300">
                        Nome Completo *
                      </Label>
                      <Input
                        id="name"
                        placeholder="Seu nome"
                        required
                        className="border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:border-white/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">
                        E-mail *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        required
                        className="border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:border-white/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-300">
                        Telefone *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(00) 00000-0000"
                        required
                        className="border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:border-white/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-gray-300">
                        Cidade
                      </Label>
                      <Input
                        id="city"
                        placeholder="Sua cidade"
                        className="border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:border-white/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Vehicle Information */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-light text-white">Informações do Veículo</h2>

                  <div className="grid gap-6 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="brand" className="text-gray-300">
                        Marca
                      </Label>
                      <Input
                        id="brand"
                        placeholder="Ex: Toyota"
                        className="border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:border-white/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="model" className="text-gray-300">
                        Modelo
                      </Label>
                      <Input
                        id="model"
                        placeholder="Ex: Corolla"
                        className="border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:border-white/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="year" className="text-gray-300">
                        Ano
                      </Label>
                      <Input
                        id="year"
                        placeholder="Ex: 2020"
                        className="border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:border-white/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Service Type */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-light text-white">Tipo de Serviço</h2>

                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-gray-300">
                      Selecione o serviço *
                    </Label>
                    <Select required>
                      <SelectTrigger
                        id="service"
                        className="border-white/10 bg-white/5 text-white focus:border-white/20"
                      >
                        <SelectValue placeholder="Escolha um serviço" />
                      </SelectTrigger>
                      <SelectContent className="border-white/10 bg-zinc-900">
                        <SelectItem value="manutencao">
                          <div className="flex items-center gap-2">
                            <Settings className="h-4 w-4" />
                            <span>Manutenção Preventiva</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="reparo">
                          <div className="flex items-center gap-2">
                            <Wrench className="h-4 w-4" />
                            <span>Reparo Mecânico</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="pecas">
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4" />
                            <span>Compra de Peças</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="diagnostico">
                          <div className="flex items-center gap-2">
                            <Car className="h-4 w-4" />
                            <span>Diagnóstico Completo</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-gray-300">
                      Descrição do Serviço *
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva detalhadamente o serviço ou peça que você precisa..."
                      required
                      rows={6}
                      className="border-white/10 bg-white/5 text-white placeholder:text-gray-500 focus:border-white/20"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col items-center gap-4 pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-white text-black hover:bg-gray-200 md:w-auto md:px-12"
                  >
                    Solicitar Orçamento
                  </Button>
                  <p className="text-center text-sm text-gray-500">Responderemos em até 24 horas úteis</p>
                </div>
              </form>
            </div>

            {/* Additional Info Cards */}
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="glass-card rounded-xl p-6 text-center">
                <div className="mb-3 flex justify-center">
                  <div className="rounded-full bg-white/5 p-3">
                    <Wrench className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="mb-2 font-medium text-white">Orçamento Gratuito</h3>
                <p className="text-sm text-gray-400">Sem compromisso ou taxas ocultas</p>
              </div>

              <div className="glass-card rounded-xl p-6 text-center">
                <div className="mb-3 flex justify-center">
                  <div className="rounded-full bg-white/5 p-3">
                    <Settings className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="mb-2 font-medium text-white">Resposta Rápida</h3>
                <p className="text-sm text-gray-400">Retorno em até 24 horas úteis</p>
              </div>

              <div className="glass-card rounded-xl p-6 text-center">
                <div className="mb-3 flex justify-center">
                  <div className="rounded-full bg-white/5 p-3">
                    <Package className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="mb-2 font-medium text-white">Peças Originais</h3>
                <p className="text-sm text-gray-400">Garantia de qualidade e procedência</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
