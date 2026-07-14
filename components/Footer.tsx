"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ChevronUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-white border-t border-primary-hover pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          {/* Professional Brand */}
          <div className="md:col-span-6 space-y-4">
            <span className="font-serif text-2xl font-bold tracking-tight block">Dra. Marta Dantas</span>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Atendimento psicológico clínico especializado fundamentado na Terapia Cognitivo-Comportamental (TCC), promovendo bem-estar e saúde mental de forma ética e profissional.
            </p>
            <div className="inline-block text-xs bg-white/10 px-3 py-1.5 rounded-full font-medium tracking-wide">
              CRP 13/11044 • Conselho Regional de Psicologia
            </div>
          </div>

          {/* Site Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-wider text-secondary">Navegação</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/#inicio" className="hover:text-white transition-colors">Início</Link></li>
              <li><Link href="/#sobre" className="hover:text-white transition-colors">Sobre Mim</Link></li>
              <li><Link href="/#especialidades" className="hover:text-white transition-colors">Especialidades</Link></li>
              <li><Link href="/#como-funciona" className="hover:text-white transition-colors">Como Funciona</Link></li>
              <li><Link href="/#faq" className="hover:text-white transition-colors">Perguntas Frequentes</Link></li>
              <li><Link href="/artigos" className="hover:text-white transition-colors">Artigos Científicos</Link></li>
            </ul>
          </div>

          {/* Legal / Ethics */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-wider text-secondary">Informações Úteis</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Conselho Federal de Psicologia (CFP)</li>
              <li>Código de Ética do Psicólogo</li>
              <li>Terapia Presencial e Online</li>
              <li>Emissão de Recibos para Reembolso</li>
            </ul>
          </div>
        </div>

        {/* Emergency Alert (Ethical mandate) */}
        <div className="my-8 p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="p-2 bg-amber-500/20 text-amber-300 rounded-lg shrink-0">
            <ShieldAlert size={24} />
          </div>
          <div className="space-y-1">
            <h5 className="text-sm font-bold text-amber-200">Atenção: Este site não realiza atendimentos de urgência ou emergência.</h5>
            <p className="text-xs text-white/70 leading-relaxed">
              Em caso de crise grave, risco de automutilação ou emergência psiquiátrica, por favor, ligue para o <strong>CVV (Centro de Valorização da Vida) no 188</strong>, dirija-se ao pronto-socorro mais próximo ou acione o SAMU (192).
            </p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 text-xs text-white/50 space-y-4 sm:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} Dra. Marta Dantas. Todos os direitos reservados.
          </div>
          
          <div className="flex items-center gap-6">
            <span>CRP 13/11044</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-white transition-colors focus:outline-none"
              aria-label="Voltar ao topo"
            >
              <span>Voltar ao topo</span>
              <ChevronUp size={16} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
