import { Logo } from "./logo"
import { Facebook, Instagram, Phone } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
          {/* Logo com Tagline */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <h1 className="text-lg text-muted-foreground font-light">VL Autopeças</h1>
      
            <p className="text-xs text-muted-foreground tracking-wide font-light">Peças e Reparos de Qualidade</p>
          </div>

          {/* Links Principais */}
          <div className="flex-1 flex items-center justify-center gap-8 text-muted-foreground">
            <a 
              href="/about" 
              className="text-lg text-muted-foreground hover:text-white hover:underline transition-colors"
            >
              Sobre
            </a>
            <a 
              href="/contact" 
              className="text-lg text-muted-foreground hover:text-white hover:underline transition-colors"
            >
              Contato
            </a>
            <a 
              href="/products" 
              className="text-lg text-muted-foreground hover:text-white hover:underline transition-colors"
            >
              Produtos
            </a>
          </div>

          {/* Redes Sociais Micro */}
          <div className="flex gap-2">
            <a 
              href="#" 
              className="w-5 h-5 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all duration-200"
              aria-label="Facebook"
            >
              <Facebook className="w-3 h-3 text-white" />
            </a>
            <a 
              href="#" 
              className="w-5 h-5 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all duration-200"
              aria-label="Instagram"
            >
              <Instagram className="w-3 h-3 text-white" />
            </a>
            <a 
              href="#" 
              className="w-5 h-5 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all duration-200"
              aria-label="WhatsApp"
            >
              <Phone className="w-3 h-3 text-white" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/5 pt-3 text-center">
          <p className="text-xs text-muted-foreground">
            © {currentYear} V.L Autopeças. Todos os direitos reservados. 🔧
          </p>
        </div>
      </div>
    </footer>
  )
}
