"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Search, Plus, Calendar, User, Clock, ArrowLeft, X, Filter } from "lucide-react";

interface Article {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  content: string;
  author: string;
}

const DEFAULT_ARTICLES: Article[] = [
  {
    id: "1",
    title: "O que é Terapia Cognitivo-Comportamental (TCC) e como ela funciona?",
    category: "TCC",
    readTime: "5 min",
    date: "14 Jul 2026",
    summary: "Entenda os princípios básicos da TCC, uma abordagem prática e focada na reestruturação de pensamentos para melhorar o bem-estar emocional.",
    content: "A Terapia Cognitivo-Comportamental (TCC) é uma abordagem de psicoterapia estruturada, focada no presente e direcionada para a resolução de problemas atuais. Criada pelo Dr. Aaron Beck nos anos 60, ela se baseia no princípio de que a forma como pensamos (cognição) e agimos (comportamento) influencia diretamente a forma como nos sentimos.\n\nNa TCC, psicólogo e paciente trabalham em conjunto como parceiros em um processo chamado empirismo colaborativo. O objetivo é identificar pensamentos automáticos disfuncionais (padrões de pensamento irrealistas ou negativos) que geram sofrimento emocional e, a partir disso, desenvolver pensamentos mais realistas e adaptativos.\n\nPor exemplo, diante de um erro no trabalho, uma pessoa pode pensar: 'Eu faço tudo errado, sou um fracasso total' (distorção cognitiva de supergeneralização). A TCC ajuda a reestruturar esse pensamento para algo como: 'Eu cometi um erro específico neste relatório, mas tenho capacidade para corrigir e já fiz muitos trabalhos excelentes anteriormente'.\n\nEssa mudança cognitiva resulta em alívio emocional e em comportamentos mais saudáveis. A TCC é amplamente recomendada por diretrizes médicas internacionais devido à sua eficácia comprovada cientificamente no tratamento de ansiedade, depressão, fobias e transtornos obsessivos.",
    author: "Dra. Marta Dantas",
  },
  {
    id: "2",
    title: "5 Estratégias Práticas para Controlar a Ansiedade no Dia a Dia",
    category: "Ansiedade",
    readTime: "4 min",
    date: "10 Jul 2026",
    summary: "Descubra técnicas simples de respiração, atenção plena e reestruturação cognitiva para lidar com momentos de crise de ansiedade.",
    content: "A ansiedade é uma reação natural do corpo a situações de ameaça ou estresse. No entanto, quando ela se torna excessiva e persistente, pode prejudicar a qualidade de vida. Felizmente, a Terapia Cognitivo-Comportamental oferece estratégias muito eficazes para gerenciá-la no cotidiano:\n\n1. Respiração Diafragmática (Quatro Tempos): Em momentos de alta tensão, nossa respiração fica curta e rápida. Pratique respirar pelo abdômen: inspire pelo nariz contando até 4, segure por 2 segundos e expire lentamente pela boca contando até 6. Isso sinaliza ao cérebro que você está seguro.\n\n2. Técnica de Aterramento (5-4-3-2-1): Ajuda a trazer a mente de volta ao momento presente quando os pensamentos estão acelerados. Identifique ao seu redor: 5 coisas que pode ver, 4 coisas que pode tocar, 3 sons que pode ouvir, 2 cheiros que pode sentir e 1 sabor que pode provar.\n\n3. Registro de Pensamentos: Quando sentir ansiedade subir, escreva o que estava pensando naquele exato momento. Pergunte-se: 'Quais evidências reais eu tenho de que esse pior cenário vai acontecer?' e 'Qual é a alternativa mais provável?'\n\n4. Aceitação Ativa: Lutar desesperadamente contra a ansiedade tende a aumentá-la. Aceite que você está sentindo o desconforto físico (taquicardia, suor) e lembre-se de que é uma onda passageira, não uma ameaça real à sua vida.\n\n5. Rotina de Higiene do Sono e Exercícios: Pequenas mudanças biológicas, como reduzir telas antes de dormir e praticar atividades físicas regulares, reduzem significativamente a carga geral de estresse do corpo.",
    author: "Dra. Marta Dantas",
  },
  {
    id: "3",
    title: "A Importância da Autocompaixão no Processo Terapêutico",
    category: "Autoestima",
    readTime: "6 min",
    date: "05 Jul 2026",
    summary: "Aprenda por que ser gentil consigo mesmo durante as dificuldades é fundamental para construir uma autoestima sólida e resiliente.",
    content: "Muitas vezes, somos nossos juízes mais implacáveis. Quando erramos ou falhamos em atingir nossas próprias metas, o diálogo interno costuma ser de forte autocrítica e punição. No entanto, a psicologia mostra que a autocompaixão é um caminho muito mais eficaz para o crescimento pessoal.\n\nA autocompaixão, conceito estudado pela Dra. Kristin Neff, envolve três pilares principais:\n\n1. Autogentileza versus Autojulgamento: Tratar-se com calor e compreensão quando sofremos, falhamos ou nos sentimos inadequados, em vez de nos criticarmos severamente.\n\n2. Humanidade Comum versus Isolamento: Reconhecer que o sofrimento e a falha pessoal fazem parte da experiência humana compartilhada. Todos nós erramos, nos sentimos frustrados e passamos por fases difíceis; você não está sozinho em suas imperfeições.\n\n3. Atenção Plena (Mindfulness) versus Superidentificação: Manter uma consciência equilibrada de nossas emoções dolorosas, observando-as sem tentar negá-las nem nos deixarmos levar por elas em um espiral de desespero.\n\nNo processo terapêutico na abordagem TCC, trabalhamos a autocompaixão para flexibilizar regras rígidas que geram sofrimento ('eu devo ser sempre perfeito', 'não posso falhar'). Ao aprender a se acolher, você reduz a ansiedade e a autodepreciação, abrindo espaço para mudanças comportamentais autênticas e gentis.",
    author: "Dra. Marta Dantas",
  },
];

const CATEGORIES = ["Todos", "TCC", "Ansiedade", "Autoestima", "Saúde Mental", "Outros"];

export default function ArtigosPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newArticle, setNewArticle] = useState({
    title: "",
    category: "Saúde Mental",
    summary: "",
    content: "",
    author: "Dra. Marta Dantas",
    readTime: "5 min",
  });

  // Load articles from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("psi_artigos");
    if (stored) {
      try {
        setArticles(JSON.parse(stored));
      } catch (e) {
        setArticles(DEFAULT_ARTICLES);
      }
    } else {
      setArticles(DEFAULT_ARTICLES);
      localStorage.setItem("psi_artigos", JSON.stringify(DEFAULT_ARTICLES));
    }
  }, []);

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Article = {
      ...newArticle,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    const updated = [created, ...articles];
    setArticles(updated);
    localStorage.setItem("psi_artigos", JSON.stringify(updated));

    // Reset Form & Close Modal
    setNewArticle({
      title: "",
      category: "Saúde Mental",
      summary: "",
      content: "",
      author: "Dra. Marta Dantas",
      readTime: "5 min",
    });
    setIsModalOpen(false);
  };

  const handleDeleteArticle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Deseja realmente excluir este artigo?")) {
      const updated = articles.filter((art) => art.id !== id);
      setArticles(updated);
      localStorage.setItem("psi_artigos", JSON.stringify(updated));
      if (selectedArticle?.id === id) {
        setSelectedArticle(null);
      }
    }
  };

  const filteredArticles = articles.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "Todos" || art.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Header />

      <main className="flex-grow pt-28 pb-16 bg-gradient-to-b from-accent/30 via-background to-background min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Article View Mode */}
          {selectedArticle ? (
            <div className="max-w-3xl mx-auto space-y-8 bg-card-bg border border-border/80 p-6 sm:p-10 rounded-3xl shadow-sm">
              <button
                onClick={() => setSelectedArticle(null)}
                className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-secondary transition-colors duration-200"
              >
                <ArrowLeft size={16} />
                <span>Voltar para a lista</span>
              </button>

              <div className="space-y-4">
                <span className="inline-block px-3 py-1 bg-accent border border-border text-secondary text-xs font-semibold uppercase tracking-wider rounded-full">
                  {selectedArticle.category}
                </span>
                
                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary dark:text-foreground leading-tight">
                  {selectedArticle.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted pt-2 border-y border-border/50 py-3">
                  <div className="flex items-center gap-1.5">
                    <User size={16} className="text-secondary" />
                    <span>Por <strong>{selectedArticle.author}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={16} className="text-secondary" />
                    <span>{selectedArticle.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-secondary" />
                    <span>Leitura: {selectedArticle.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Summary quote */}
              <blockquote className="border-l-4 border-secondary pl-4 italic text-text-muted text-base sm:text-lg bg-accent/40 py-3 pr-2 rounded-r-lg">
                {selectedArticle.summary}
              </blockquote>

              {/* Main content formatted with paragraphs */}
              <div className="text-text-muted text-base sm:text-lg leading-relaxed whitespace-pre-line space-y-6">
                {selectedArticle.content}
              </div>
            </div>
          ) : (
            // Article List Mode
            <div className="space-y-12">
              
              {/* Header Title */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/60 pb-8">
                <div className="space-y-2">
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-primary dark:text-foreground">
                    Artigos & Saúde Mental
                  </h1>
                  <p className="text-text-muted text-sm sm:text-base max-w-xl">
                    Textos informativos, reflexões clínicas e explicações científicas sobre a Terapia Cognitivo-Comportamental produzidos por psicólogos.
                  </p>
                </div>
                
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 px-5 py-3 bg-secondary text-white hover:bg-secondary-hover font-medium rounded-full shadow-md hover:shadow-lg transition-all self-start md:self-auto text-sm shrink-0"
                >
                  <Plus size={18} />
                  <span>Publicar Artigo</span>
                </button>
              </div>

              {/* Filters & Search */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Search input */}
                <div className="lg:col-span-4 relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="text"
                    placeholder="Pesquisar artigos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-card-bg border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-full outline-none text-sm text-primary dark:text-foreground transition-all"
                  />
                </div>

                {/* Categories */}
                <div className="lg:col-span-8 flex flex-wrap gap-2 items-center">
                  <Filter size={16} className="text-text-muted mr-1 hidden sm:inline" />
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                        selectedCategory === cat
                          ? "bg-primary text-white border-primary"
                          : "bg-card-bg text-text-muted border-border hover:bg-accent"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Articles Grid List */}
              {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredArticles.map((art) => (
                    <article
                      key={art.id}
                      onClick={() => setSelectedArticle(art)}
                      className="bg-card-bg border border-border/80 hover:border-secondary p-6 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-accent px-2.5 py-1 rounded-full border border-border/50">
                            {art.category}
                          </span>
                          
                          {/* Only show delete button for non-default user articles for safety, or allow delete on all since it resets to default on refresh if localStorage is empty */}
                          <button
                            onClick={(e) => handleDeleteArticle(art.id, e)}
                            className="text-text-muted hover:text-red-500 p-1.5 rounded-full hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                            title="Excluir artigo"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        <h3 className="font-serif font-bold text-xl text-primary dark:text-foreground line-clamp-2 group-hover:text-secondary transition-colors duration-200">
                          {art.title}
                        </h3>

                        <p className="text-text-muted text-sm leading-relaxed line-clamp-3">
                          {art.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-6 mt-6 border-t border-border/40 text-xs text-text-muted">
                        <div className="flex items-center gap-1">
                          <Calendar size={12} />
                          <span>{art.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          <span>{art.readTime}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-card-bg border border-border/60 rounded-3xl space-y-3">
                  <p className="text-text-muted text-lg font-medium">Nenhum artigo encontrado.</p>
                  <p className="text-xs text-text-muted/80">Tente buscar por termos diferentes ou selecione outra categoria.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Add Article Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-card-bg border border-border rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-border/60 mb-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-primary dark:text-foreground">
                  Publicar Novo Artigo
                </h2>
                <p className="text-xs text-text-muted mt-1">
                  Adicione reflexões, dicas ou estudos sobre saúde mental.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full hover:bg-accent text-text-muted hover:text-primary transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleCreateArticle} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                  Título do Artigo *
                </label>
                <input
                  type="text"
                  required
                  value={newArticle.title}
                  onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                  placeholder="Ex: Como lidar com pensamentos intrusivos"
                  className="w-full px-4 py-2.5 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                    Categoria *
                  </label>
                  <select
                    value={newArticle.category}
                    onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })}
                    className="w-full px-3 py-2.5 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all"
                  >
                    {CATEGORIES.slice(1).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                    Autor *
                  </label>
                  <input
                    type="text"
                    required
                    value={newArticle.author}
                    onChange={(e) => setNewArticle({ ...newArticle, author: e.target.value })}
                    className="w-full px-4 py-2.5 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                    Tempo de Leitura *
                  </label>
                  <input
                    type="text"
                    required
                    value={newArticle.readTime}
                    onChange={(e) => setNewArticle({ ...newArticle, readTime: e.target.value })}
                    placeholder="Ex: 5 min"
                    className="w-full px-4 py-2.5 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                  Breve Resumo (Introdução) *
                </label>
                <input
                  type="text"
                  required
                  value={newArticle.summary}
                  onChange={(e) => setNewArticle({ ...newArticle, summary: e.target.value })}
                  placeholder="Um pequeno parágrafo chamativo para listar nos resultados..."
                  className="w-full px-4 py-2.5 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                  Conteúdo Completo *
                </label>
                <textarea
                  required
                  rows={8}
                  value={newArticle.content}
                  onChange={(e) => setNewArticle({ ...newArticle, content: e.target.value })}
                  placeholder="Escreva aqui o artigo completo..."
                  className="w-full px-4 py-2.5 bg-accent/40 border border-border focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl outline-none text-sm text-primary dark:text-foreground transition-all resize-none"
                />
              </div>

              <div className="flex gap-4 pt-4 justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 border border-border text-sm text-primary dark:text-foreground font-semibold rounded-full hover:bg-accent transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-secondary text-white hover:bg-secondary-hover font-semibold rounded-full shadow-md hover:shadow-lg transition-all text-sm"
                >
                  Publicar Artigo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
