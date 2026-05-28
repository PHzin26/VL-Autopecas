import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Star, StarOff } from "lucide-react"

export default function ProductsPage() {
  // Função helper para renderizar estrelas baseadas na nota (ex.: 4.2 = 4 cheias + 1 meia/vazia)
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalf = rating % 1 !== 0
    const stars = []
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)
      } else if (i === fullStars && hasHalf) {
        stars.push(<Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />) // Simula meia com cheia parcial, ou use ícone custom
      } else {
        stars.push(<StarOff key={i} className="w-4 h-4 text-yellow-400" />)
      }
    }
    return stars
  }

  const products = [
    {
      id: 1,
      name: "Filtro de Óleo",
      brand: "Bosch",
      price: "R$ 49,90",
      rating: 4.8,
      image: "/filtro-oleo.jpg" // Placeholder: adicione imagem real em /public
    },
    {
      id: 2,
      name: "Pastilhas de Freio",
      brand: "Brembo",
      price: "R$ 199,90",
      rating: 4.5,
      image: "/pastilhas-freio.jpg"
    },
    {
      id: 3,
      name: "Bateria Automotiva",
      brand: "Moura",
      price: "R$ 299,90",
      rating: 4.9,
      image: "/bateria.jpg"
    },
    {
      id: 4,
      name: "Pneu Radial",
      brand: "Michelin",
      price: "R$ 459,90",
      rating: 4.7,
      image: "/pneu.jpg"
    },
    {
      id: 5,
      name: "Filtro de Ar",
      brand: "Mann",
      price: "R$ 79,90",
      rating: 4.6,
      image: "/filtro-ar.jpg"
    },
    {
      id: 6,
      name: "Velas de Ignição",
      brand: "NGK",
      price: "R$ 129,90",
      rating: 4.4,
      image: "/velas.jpg"
    }
  ]

  return (
    <div className="min-h-screen">
      <Header />

      <section id="produtos" className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4 text-white tracking-tight">Nossos Produtos</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Descubra nossa seleção de peças automotivas de marcas renomadas, com qualidade garantida e preços acessíveis para o seu veículo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="glass-card rounded-2xl p-6">
                {/* Imagem Aumentada: h-64 (256px) em vez de h-48 (192px) */}
                <div className="relative h-64 rounded-xl overflow-hidden mb-4">
                  <img 
                    src={product.image} 
                    alt={`${product.name} ${product.brand}`} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                    {product.rating.toFixed(1)}/5
                  </div>
                </div>
                <h3 className="text-lg font-light text-white mb-2">
                  {product.name} <span className="text-muted-foreground">({product.brand})</span>
                </h3>
                <p className="text-2xl font-bold text-white mb-3">{product.price}</p>
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(product.rating)}
                </div>
                <Button className="w-full bg-white text-black hover:bg-white/90">
                  Ver Detalhes
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}
