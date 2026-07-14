"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: "Como funciona a primeira sessão de terapia?",
      answer: "A primeira sessão é um momento de acolhimento e escuta inicial. Nela, busco conhecer você, compreender as suas principais queixas e entender o que o motivou a buscar ajuda terapêutica. Também explicarei brevemente como funciona a abordagem da Terapia Cognitivo-Comportamental (TCC) e alinharemos as expectativas do processo.",
    },
    {
      question: "Qual é a duração e a frequência das sessões?",
      answer: "Cada sessão de psicoterapia tem duração aproximada de 50 minutos. A frequência padrão recomendada no início do tratamento é semanal, permitindo maior engajamento e continuidade das intervenções de TCC. Com a evolução do processo, as sessões podem ser espaçadas para quinzenais e, eventualmente, mensais (fase de manutenção).",
    },
    {
      question: "Dra. Marta Dantas atende convênios médicos?",
      answer: "Os atendimentos são realizados de forma particular. No entanto, forneço recibos detalhados e notas fiscais com todas as especificações técnicas exigidas pelos planos de saúde para solicitar reembolso integral ou parcial, a depender do seu contrato de saúde de acordo com a legislação do setor.",
    },
    {
      question: "Como funciona o atendimento online? É realmente seguro?",
      answer: "Sim, é totalmente seguro e regulamentado pelo Conselho Federal de Psicologia (CFP). As sessões virtuais são feitas por meio de plataformas de videochamada criptografadas (como Google Meet ou Zoom) em salas privadas. Para garantir o sigilo, recomendo que o paciente utilize fones de ouvido e esteja em um local reservado e livre de interrupções durante o atendimento.",
    },
    {
      question: "Atende qual público? Há limite de idade?",
      answer: "O consultório está focado no atendimento psicológico de adolescentes e adultos. Cada sessão é personalizada de acordo com a faixa etária e as necessidades de desenvolvimento e maturidade emocional de cada paciente.",
    },
    {
      question: "Como funciona a política de cancelamento ou reagendamento?",
      answer: "Solicito que qualquer alteração de horário ou cancelamento de sessão seja feito com no mínimo 24 horas de antecedência. Isso possibilita reorganizar a agenda e disponibilizar o horário para outras pessoas em fila de espera. Cancelamentos de última hora sem justificativa de força maior podem estar sujeitos a cobrança contratual.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-card-bg border-y border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider block font-sans">Dúvidas Frequentes</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-primary dark:text-foreground">
            Perguntas Comuns sobre Psicoterapia
          </h2>
          <div className="w-12 h-1 bg-secondary mx-auto rounded"></div>
          <p className="text-text-muted text-sm sm:text-base max-w-2xl mx-auto">
            Tem dúvidas sobre como funciona o processo clínico ou o atendimento? Veja as respostas para os questionamentos mais frequentes.
          </p>
        </div>

        {/* Accordion Wrapper */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={`border border-border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "bg-accent/30 border-secondary/50 shadow-sm" : "bg-card-bg"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none transition-colors duration-200"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4 pr-4">
                    <HelpCircle className={`w-5 h-5 shrink-0 mt-0.5 transition-colors ${isOpen ? "text-secondary" : "text-text-muted"}`} />
                    <span className="font-serif font-bold text-base sm:text-lg text-primary dark:text-foreground">
                      {item.question}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-full bg-accent text-text-muted transition-transform duration-300 ${isOpen ? "rotate-180 text-secondary bg-secondary/10" : ""}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-border/60" : "max-h-0"
                  }`}
                >
                  <div className="p-5 md:p-6 text-text-muted text-sm sm:text-base leading-relaxed">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
