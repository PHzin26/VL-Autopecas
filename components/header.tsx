"use client"

import { Logo } from "./logo"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/5">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo à esquerda */}
        <Link href="/" className="flex-1">
          <Logo />
        </Link>

        {/* Menu centralizado */}
        <nav className="flex-1 flex items-center justify-center gap-8">
          <Link
            href="/about"
            className="text-lg text-muted-foreground hover:text-white hover:underline transition-colors"
          >
            Sobre
          </Link>
          <Link
            href="/contact"
            className="text-lg text-muted-foreground hover:text-white hover:underline transition-colors"
          >
            Contato
          </Link>
          <Link
            href="/products"
            className="text-lg text-muted-foreground hover:text-white hover:underline transition-colors"
          >
            Produtos
          </Link>
        </nav>

        {/* Botão à direita */}
        <div className="flex-1 flex justify-end">
          <Link href="/budget">
            <Button
              size="lg"
              className="bg-white text-black hover:bg-white/90 text-base px-6 flex items-center cursor-pointer"
            >
              Solicitar Orçamento
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
