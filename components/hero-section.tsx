"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export function HeroSection() {
  const router = useRouter();
  const images = [
    "/luxury-car-engine-bay-with-chrome-parts-profession.jpg",
    "/motor.jpg",
    "/street-cars.jpg"
  ]; // 👈 adicione aqui suas imagens no /public

  const [current, setCurrent] = useState(0);

  // Troca automática a cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Fundo com carrossel */}
      <AnimatePresence mode="wait">
        <motion.img
          key={images[current]}
          src={images[current]}
          alt="Auto parts background"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      </AnimatePresence>

      {/* Camada de gradiente escuro */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black z-0" />

      {/* Conteúdo */}
      <div className="container mx-auto px-4 z-10 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light mb-6 text-gradient tracking-tight text-white">
          VL - Autopeças e Reparos
        </h1>
        <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto font-light tracking-wide">
          Excelência em peças automotivas e reparos especializados
        </p>
       
           
         

      {/* Indicador de rolagem */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/40 rounded-full animate-bounce" />
        </div>
      </div>
     </div>
    </section>
  );
}
