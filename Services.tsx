"use client";

import React from "react";
import { Brain, Users, Video, Home, Sparkles, Smile, ShieldCheck, HeartHandshake } from "lucide-react";

export default function Services() {
  const specialties = [
    {
      icon: <Smile className="w-8 h-8 text-secondary" />,
      title: "Ansiedade e Estresse",
      description: "Desenvolva estratégias práticas para gerenciar a ansiedade, crises de pânico, estresse crônico e a sobrecarga do dia a dia por meio de técnicas cognitivas e comportamentais.",
    },
    {
      icon: <Brain className="w-8 h-8 text-secondary" />,
      title: "Depressão e Humor",
      description: "Apoio clínico especializado para lidar com a tristeza persistente, apatia, perda de interesse e regulação do humor, reconstruindo uma rotina ativa e significativa.",
    },
    {
      icon: <Sparkles className="w-8 h-8 text-secondary" />,
      title: "Autoestima e Autoconhecimento",
      description: "Fortaleça sua relação consigo mesmo. Identifique crenças limitantes, desenvolva a autoaceitação e melhore sua autoconfiança nas decisões cotidianas.",
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-secondary" />,
      title: "Dificuldades de Relacionamento",
      description: "Mediação interna para conflitos interpessoais, sejam familiares, amorosos ou profissionais, estimulando a comunicação assertiva e limites saudáveis.",
    },
    {
      icon: <Users className="w-8 h-8 text-secondary" />,
      title: "Terapia para Adolescentes",
      description: "Acompanhamento focado nos desafios da adolescência: pressão escolar, conflitos familiares, identidade, autoimagem e habilidades de socialização.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-secondary" />,
      title: "Desenvolvimento de Habilidades",
      description: "Treino de assertividade, resolução de problemas, inteligência emocional e hábitos saudáveis para enfrentar as transições de vida com resiliência.",
    },
  ];

  const modalities = [
    {
      icon: <Home className="w-10 h-10 text-primary dark:text-foreground" />,
      title: "Atendimento Presencial",
      location: "Sousa, PB",
      facility: "Casa de Saúde Bom Jesus",
      description: "Consultório preparado para oferecer total privacidade, conforto e segurança em sessões cara a cara.",
    },
    {
      icon: <Video className="w-10 h-10 text-primary dark:text-foreground" />,
      title: "Atendimento Online",
      location: "Todo o Brasil",
      facility: "Videoconferência Segura",
      description: "Flexibilidade de horários e atendimento no conforto da sua casa através de plataformas com sigilo criptografado.",
    },
  ];

  return (
    <section id="especialidades" className="py-16 md:py-24 bg-gradient-to-b from-background to-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider block">Serviços Clínicos</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-primary dark:text-foreground">
            Áreas de Atuação e Especialidades
          </h2>
          <div className="w-12 h-1 bg-secondary mx-auto rounded"></div>
          <p className="text-text-muted text-base sm:text-lg">
            A Terapia Cognitivo-Comportamental (TCC) se concentra em reestruturar pensamentos disfuncionais para promover comportamentos mais funcionais e saudáveis.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialties.map((spec, index) => (
            <div
              key={index}
              className="bg-card-bg border border-border/80 hover:border-secondary p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="p-3 bg-accent rounded-xl w-fit mb-6 transition-colors group-hover:bg-accent/80">
                {spec.icon}
              </div>
              <h3 className="font-serif font-bold text-lg text-primary dark:text-foreground mb-3">
                {spec.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {spec.description}
              </p>
            </div>
          ))}
        </div>

        {/* Modalities Section */}
        <div id="como-funciona" className="mt-20 md:mt-28">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider block">Formatos de Sessão</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-primary dark:text-foreground">
              Como ocorrem os atendimentos?
            </h3>
            <p className="text-text-muted text-sm sm:text-base">
              Você pode optar pelo atendimento que melhor se adapta à sua rotina e necessidade. Ambas as modalidades mantêm os mesmos padrões de sigilo e rigor científico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {modalities.map((mod, index) => (
              <div
                key={index}
                className="bg-card-bg border border-border/80 p-8 rounded-2xl flex flex-col items-center text-center space-y-4 shadow-sm relative overflow-hidden"
              >
                {/* Decorative border line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-secondary"></div>
                
                <div className="p-4 bg-accent rounded-full mb-2">
                  {mod.icon}
                </div>
                
                <h4 className="font-serif font-bold text-xl text-primary dark:text-foreground">
                  {mod.title}
                </h4>
                
                <div className="flex flex-col text-xs text-text-muted font-medium">
                  <span className="text-secondary">{mod.facility}</span>
                  <span>{mod.location}</span>
                </div>

                <p className="text-text-muted text-sm leading-relaxed max-w-xs">
                  {mod.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
