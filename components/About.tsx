"use client";

import React from "react";
import Image from "next/image";
import { GraduationCap, Heart, Award, HeartHandshake } from "lucide-react";

export default function About() {
  return (
    <section id="sobre" className="py-16 md:py-24 bg-card-bg border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image Block */}
          <div className="lg:col-span-5 flex justify-center relative order-last lg:order-first">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-90 lg:h-90">
              {/* Artistic border accent */}
              <div className="absolute inset-0 border border-primary rounded-2xl -translate-x-4 -translate-y-4 -z-10"></div>
              
              {/* Support Image (1.PNG) */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl border border-border bg-accent">
                <Image
                  src="/1.PNG"
                  alt="Dra. Marta Dantas - Atendimento Clínico"
                  fill
                  className="object-cover object-center hover:scale-102 transition-transform duration-500"
                  sizes="(max-w-768px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>

          {/* Biography Block */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="space-y-3">
              <span className="text-secondary font-semibold text-sm uppercase tracking-wider block">Sobre Mim</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-primary dark:text-foreground">
                Conheça a Dra. Marta Dantas
              </h2>
              <div className="w-12 h-1 bg-secondary rounded"></div>
            </div>

            <div className="space-y-4 text-text-muted leading-relaxed text-base sm:text-lg">
              <p>
                Sou psicóloga clínica registrada no conselho regional sob o <strong>CRP 13/11044</strong>. Atuo com foco na <strong>Terapia Cognitivo-Comportamental (TCC)</strong>, uma abordagem estruturada, focada no presente e cientificamente validada para o tratamento de diversos transtornos e desenvolvimento pessoal.
              </p>
              <p>
                Acredito que a terapia é um espaço seguro de escuta acolhedora, livre de julgamentos. Meu objetivo é auxiliar você a compreender a relação entre seus pensamentos, emoções e comportamentos, capacitando-o a desenvolver ferramentas saudáveis para enfrentar os desafios diários.
              </p>
              <p>
                Ofereço atendimento presencial na <strong>Casa de Saúde Bom Jesus</strong>, localizada em Sousa - PB, e também realizo atendimentos na modalidade <strong>Online</strong> para pacientes de todo o Brasil e brasileiros no exterior, assegurando o mesmo sigilo e compromisso ético do consultório presencial.
              </p>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-accent text-secondary shrink-0 h-fit">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary dark:text-foreground text-base">Abordagem Baseada em Evidências</h4>
                  <p className="text-sm text-text-muted mt-1">Uso de técnicas validadas pela ciência (TCC) para resultados duradouros.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-accent text-secondary shrink-0 h-fit">
                  <HeartHandshake size={22} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary dark:text-foreground text-base">Relação Terapêutica Empática</h4>
                  <p className="text-sm text-text-muted mt-1">Um processo de colaboração mútua baseado na confiança e no respeito.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-accent text-secondary shrink-0 h-fit">
                  <Heart size={22} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary dark:text-foreground text-base">Cuidado Acolhedor</h4>
                  <p className="text-sm text-text-muted mt-1">Sessões personalizadas focadas na sua história única e nos seus objetivos.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-accent text-secondary shrink-0 h-fit">
                  <Award size={22} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary dark:text-foreground text-base">Ética e Sigilo Profissional</h4>
                  <p className="text-sm text-text-muted mt-1">Atuação rigorosamente em conformidade com o Código de Ética do Psicólogo.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
