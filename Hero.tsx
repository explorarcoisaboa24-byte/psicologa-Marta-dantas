"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, MapPin } from "lucide-react";

export default function Hero() {
  const waMessage = encodeURIComponent("Olá Dra. Marta Dantas, vim através do seu site e gostaria de agendar uma consulta.");
  const waUrl = `https://wa.me/558399627830?text=${waMessage}`;

  return (
    <section id="inicio" className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-b from-accent/50 via-background to-background">
      {/* Abstract background shapes */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 rounded-full bg-accent/40 blur-3xl opacity-60"></div>
      <div className="absolute bottom-10 left-10 -z-10 w-80 h-80 rounded-full bg-primary/5 blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-6 md:space-y-8">
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 self-center lg:self-start px-3 py-1 bg-accent border border-border text-primary font-medium text-xs sm:text-sm rounded-full">
              <ShieldCheck size={16} className="text-secondary" />
              <span>CRP 13/11044 • Atendimento Ético e Seguro</span>
            </div>
            
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary dark:text-foreground leading-tight">
              Cuidado com a sua mente, <br />
              <span className="text-secondary font-serif italic font-normal">equilíbrio</span> para a sua vida.
            </h1>
            
            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg md:text-xl text-text-muted leading-relaxed">
              Olá! Sou a <strong>Dra. Marta Dantas</strong>. Ofereço suporte terapêutico baseado em evidências científicas através da <strong>Terapia Cognitivo-Comportamental (TCC)</strong>. Vamos juntos construir um caminho de autoconhecimento e bem-estar mental.
            </p>

            {/* Quick Benefits/Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0 text-left pt-2">
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <CheckCircle2 size={18} className="text-secondary shrink-0" />
                <span>Terapia Cognitivo-Comportamental</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <CheckCircle2 size={18} className="text-secondary shrink-0" />
                <span>Adolescentes e Adultos</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <MapPin size={18} className="text-secondary shrink-0" />
                <span>Presencial em Sousa, PB</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <CheckCircle2 size={18} className="text-secondary shrink-0" />
                <span>Atendimento Online para todo o Brasil</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white hover:bg-primary-hover font-medium rounded-full shadow-lg hover:shadow-xl transition-all-custom text-base group"
              >
                <span>Agendar Consulta</span>
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#sobre"
                className="inline-flex items-center justify-center px-8 py-4 border border-border bg-card-bg/60 backdrop-blur-sm text-primary dark:text-foreground hover:bg-accent font-medium rounded-full transition-all text-base"
              >
                Conhecer a Dra. Marta
              </a>
            </div>
          </div>

          {/* Photo/Media Content */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-72 h-96 sm:w-85 sm:h-[450px] lg:w-96 lg:h-[500px] shrink-0">
              
              {/* Elegant frames/borders */}
              <div className="absolute inset-0 border border-secondary rounded-2xl translate-x-4 translate-y-4 -z-10 transition-transform duration-500 hover:translate-x-2 hover:translate-y-2"></div>
              
              {/* Background gradient block */}
              <div className="absolute inset-0 bg-accent rounded-2xl -z-10"></div>
              
              {/* Image */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-card-bg">
                <Image
                  src="/2.PNG"
                  alt="Dra. Marta Dantas - Psicóloga Clínica"
                  fill
                  priority
                  className="object-cover object-top hover:scale-105 transition-transform duration-550"
                  sizes="(max-w-768px) 100vw, 50vw"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 bg-card-bg border border-border shadow-lg p-3 rounded-xl flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Agendamentos</span>
                  <span className="text-xs font-bold text-primary dark:text-foreground">Agenda aberta para este mês</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
