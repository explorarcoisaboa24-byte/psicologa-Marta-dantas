"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle } from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const waMessage = encodeURIComponent("Olá Dra. Marta Dantas, vim através do seu site e gostaria de agendar uma consulta.");
  const waUrl = `https://wa.me/558399627830?text=${waMessage}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contato" className="py-16 md:py-24 bg-gradient-to-b from-accent/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider block">Fale Conosco</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-primary dark:text-foreground">
            Inicie Seu Processo de Cuidado
          </h2>
          <div className="w-12 h-1 bg-secondary mx-auto rounded"></div>
          <p className="text-text-muted text-sm sm:text-base">
            Estou pronta para lhe apoiar nesta jornada. Preencha o formulário abaixo ou entre em contato diretamente pelo WhatsApp para agendamentos rápidos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-card-bg border border-border/80 p-8 rounded-2xl shadow-sm space-y-8">
              <h3 className="font-serif font-bold text-xl text-primary dark:text-foreground">
                Canais de Contato
              </h3>
              
              <div className="space-y-6">
                {/* Whatsapp Link CTA */}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all group"
                >
                  <div className="p-3 bg-emerald-500 text-white rounded-lg group-hover:scale-105 transition-transform">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-800 dark:text-emerald-300 text-sm">Agendamento via WhatsApp</h4>
                    <p className="text-xs text-emerald-700/80 dark:text-emerald-400/80 mt-0.5">Resposta rápida comercial</p>
                    <span className="text-sm font-bold text-emerald-950 dark:text-white block mt-1">83 9.9962-7830</span>
                  </div>
                </a>

                {/* Local Address */}
                <div className="flex items-start gap-4 p-2">
                  <div className="p-3 bg-accent text-secondary rounded-lg shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary dark:text-foreground text-sm">Consultório Presencial</h4>
                    <p className="text-xs text-text-muted mt-0.5">Casa de Saúde Bom Jesus</p>
                    <p className="text-sm text-text-muted mt-1">Sousa - PB</p>
                  </div>
                </div>

                {/* Email Support */}
                <div className="flex items-start gap-4 p-2">
                  <div className="p-3 bg-accent text-secondary rounded-lg shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary dark:text-foreground text-sm">E-mail Profissional</h4>
                    <p className="text-xs text-text-muted mt-0.5">Para pareceres, dúvidas e relatórios</p>
                    <span className="text-sm text-text-muted font-medium block mt-1">psi.martadantas@outlook.com</span>
                  </div>
                </div>

                {/* Instagram Profile */}
                <a
                  href="https://www.instagram.com/psi.martadantas/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-2 hover:bg-accent/40 rounded-xl transition-all group"
                >
                  <div className="p-3 bg-accent text-secondary rounded-lg shrink-0 group-hover:scale-105 transition-transform">
                    <InstagramIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary dark:text-foreground text-sm">Instagram</h4>
                    <p className="text-xs text-text-muted mt-0.5">Conteúdos diários sobre TCC e Saúde Mental</p>
                    <span className="text-sm font-bold text-secondary block mt-1">@psi.martadantas</span>
                  </div>
                </a>
              </div>

              {/* Working Hours */}
              <div className="pt-6 border-t border-border/60">
                <h4 className="font-serif font-bold text-primary dark:text-foreground text-sm mb-2">Horários de Atendimento</h4>
                <div className="flex justify-between text-xs text-text-muted">
                  <span>Segunda a Sexta</span>
                  <span>08:00 às 18:00</span>
                </div>
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>Sábado</span>
                  <span>08:00 às 12:00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Block */}
          <div className="lg:col-span-7">
            <div className="bg-card-bg border border-border/80 p-8 rounded-2xl shadow-sm">
              <h3 className="font-serif font-bold text-xl text-primary dark:text-foreground mb-6">
                Envie uma Mensagem
              </h3>

              {isSubmitted ? (
                <div className="flex flex-col items-center text-center py-10 space-y-4">
                  <div className="p-4 bg-emerald-100 text-emerald-600 rounded-full animate-bounce">
                    <CheckCircle size={40} />
                  </div>
                  <h4 className="font-serif font-bold text-2xl text-primary dark:text-foreground">
                    Mensagem Recebida!
                  </h4>
                  <p className="text-text-muted max-w-sm text-sm">
                    Agradeço o seu contato. Analisarei sua mensagem com carinho e entrarei em contato nas próximas 24 horas úteis.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2 border border-border text-sm text-primary dark:text-foreground rounded-full hover:bg-accent transition-colors"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                        Seu Nome *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all"
                        placeholder="Nome completo"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all"
                        placeholder="(83) 99999-9999"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                      Seu E-mail *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all"
                      placeholder="exemplo@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                      Como posso ajudar? *
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all resize-none"
                      placeholder="Descreva brevemente o que você busca na terapia..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-white hover:bg-primary-hover font-medium rounded-full shadow-md hover:shadow-lg transition-all disabled:opacity-75 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? (
                      <span>Enviando...</span>
                    ) : (
                      <>
                        <span>Enviar Mensagem</span>
                        <Send size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
