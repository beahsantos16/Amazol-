import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ShieldCheck, Star, Heart, ArrowRight, Truck, Quote } from "lucide-react";
import { useCreateLead } from "@/hooks/use-leads";
import { useToast } from "@/hooks/use-toast";

const BUY_LINK = "https://app.coinzz.com.br/checkout/1-unidade-51rkw-0";

export default function Home() {
  const { toast } = useToast();
  const createLead = useCreateLead();
  const [email, setEmail] = useState("");

  const handleBuyClick = () => {
    window.location.href = BUY_LINK;
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    createLead.mutate(
      { email },
      {
        onSuccess: () => {
          toast({
            title: "Inscrição confirmada! ✨",
            description: "Você receberá nossas novidades em breve.",
          });
          setEmail("");
        },
        onError: () => {
          toast({
            title: "Ops!",
            description: "Ocorreu um erro ao cadastrar seu e-mail.",
            variant: "destructive",
          });
        }
      }
    );
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      {/* 1. Top Bar */}
      <div className="bg-primary text-primary-foreground py-2.5 px-4 text-center z-50 relative">
        <p className="text-xs sm:text-sm font-semibold tracking-wide flex items-center justify-center gap-2">
          <Truck className="w-4 h-4" />
          PAGUE SOMENTE NA ENTREGA — ZERO RISCO, VOCÊ SÓ PAGA QUANDO RECEBER!
        </p>
      </div>

      {/* 2. Header */}
      <header className="w-full pt-12 pb-8 flex flex-col justify-center items-center z-40 bg-transparent">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl sm:text-7xl lg:text-8xl font-display font-bold tracking-[0.25em] text-primary mb-8 drop-shadow-sm"
        >
          AMAZOLÉ
        </motion.div>
      </header>

      <main className="flex-1">
        {/* 3. Hero Section */}
        <section className="relative pt-4 pb-24 overflow-hidden">
          {/* Soft background decor */}
          <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 mb-20 w-72 h-72 bg-secondary rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div 
                initial="hidden" animate="visible" variants={staggerContainer}
                className="flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
                  <Heart className="w-4 h-4" />
                  <span>Cuidado e Carinho para sua Pele</span>
                </motion.div>
                
                <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-gray-800 mb-6">
                  O Creme Clareador Mais Completo Para <span className="text-primary relative inline-block">
                    Axilas e Virilha Escuras, Manchas de Sol, Melasma e Acne
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="4" fill="none"/></svg>
                  </span>.
                </motion.h1>

                <motion.p variants={fadeIn} className="text-lg text-muted-foreground mb-8 max-w-xl">
                  Um único produto que clareia diversas áreas do corpo com resultados visíveis já nas primeiras semanas.
                </motion.p>

                <motion.div variants={fadeIn} className="flex flex-col items-center lg:items-start mb-8">
                  <div className="text-muted-foreground line-through text-lg mb-1">De: R$ 197,90</div>
                  <div className="text-5xl sm:text-7xl font-bold text-gray-800 flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-medium">Por apenas:</span> R$ 137,90
                  </div>
                  <div className="bg-primary text-white font-bold px-8 py-3 rounded-lg inline-block transform -rotate-1 shadow-lg">
                    PAGUE SOMENTE NA ENTREGA!
                  </div>
                </motion.div>

                <motion.div variants={fadeIn} className="w-full sm:w-auto">
                  <button 
                    onClick={handleBuyClick}
                    className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white text-lg sm:text-xl font-bold px-8 py-5 rounded-full shadow-[0_10px_30px_-10px_rgba(255,47,146,0.6)] hover:shadow-[0_15px_40px_-10px_rgba(255,47,146,0.8)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group"
                  >
                    QUERO RECEBER E PAGAR NA ENTREGA
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative mx-auto w-full max-w-md lg:max-w-full"
              >
                <motion.img
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  src="/images/Design_sem_nome_(41)_1772329730845.png"
                  alt="Produto AMAZOLÉ"
                  className="w-full h-auto object-contain rounded-2xl pink-glow"
                />
                
                {/* Decorative floating elements */}
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -right-6 top-1/4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-20"
                >
                  <div className="bg-green-100 p-2 rounded-full text-green-600">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Aprovado</p>
                    <p className="text-xs text-muted-foreground">Pela ANVISA</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. Benefits Section */}
        <section className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-display">
                Por que o AMAZOLÉ está mudando a autoestima de milhares de mulheres?
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                "Clareia axilas e virilha escuras de forma uniforme",
                "Ajuda a reduzir manchas de sol e melasma",
                "Suaviza marcas de acne",
                "Fórmula segura e dermatologicamente testada",
                "Textura leve e rápida absorção",
                "Resultados visíveis nas primeiras semanas",
                "Produto aprovado pela ANVISA"
              ].map((benefit, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-background rounded-2xl p-6 shadow-sm border border-border/50 flex items-start gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <Star className="w-6 h-6 fill-primary/20" />
                  </div>
                  <p className="text-gray-800 font-medium pt-1">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Results Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-display text-gray-900">
                Resultados Reais de Quem Já Usou AMAZOLÉ
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Nossa fórmula exclusiva atua profundamente na pele trazendo resultados que você pode ver e sentir.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                "/images/BBL-BA-7-min_1772329730844.png",
                "/images/Tratamento-para-Acne-e-Manchas-nas-Costas-1024x520_1772329730847.jpg",
                "/images/images_(1)_1772329742097.jpg"
              ].map((imgSrc, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="rounded-3xl overflow-hidden shadow-lg border-4 border-white group"
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img 
                      src={imgSrc} 
                      alt="Resultado Antes e Depois" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <span className="text-white font-medium text-lg drop-shadow-md">Resultado Visível</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <button onClick={handleBuyClick} className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-full font-bold shadow-xl hover:-translate-y-1 transition-all inline-flex items-center gap-2">
                EU QUERO TER ESSES RESULTADOS
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* 6. Testimonials Section */}
        <section className="py-24 bg-white relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-display">
                O que as nossas clientes dizem
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { img: "/images/maria-Cristina-Delvecchio_1772329730846.jpeg", name: "Maria Cristina", text: "Eu tinha muita vergonha de usar regata por causa das minhas axilas. Depois de 3 semanas usando o Amazolé, a diferença é gritante! Recomendo de olhos fechados." },
                { img: "/images/1_La_crtzFkNmrKJu41jvKQQ_1772329730848.jpg", name: "Ana Paula", text: "Melasma sempre foi meu maior inimigo. O creme é super levinho, não deixa a pele oleosa e clareou manchas que eu tinha há anos. Maravilhoso!" },
                { img: "/images/21e6881e7b0a28cd9cb1140274bcebee_1772329730848.jpg", name: "Juliana Santos", text: "As manchas de acne nas minhas costas me incomodavam muito. Paguei na entrega, chegou certinho e o resultado está sendo incrível." }
              ].map((testimonial, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="bg-background rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border hover:-translate-y-2 transition-transform duration-300 relative"
                >
                  <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
                  <div className="flex items-center gap-4 mb-6">
                    <img src={testimonial.img} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover border-2 border-primary/20" />
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <div className="flex gap-1 text-yellow-400">
                        {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.text}"</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Guarantee Section */}
        <section className="py-24 relative bg-primary/5 border-y border-primary/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card rounded-3xl p-8 md:p-12 overflow-hidden relative">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
                >
                  <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-display text-gray-900">
                    Compra 100% Segura e Sem Riscos
                  </h2>
                  <p className="text-lg text-gray-700 mb-8">
                    Sua segurança é nossa prioridade. Criamos um sistema onde você tem total controle e confiança na sua compra.
                  </p>
                  
                  <ul className="space-y-4 mb-8">
                    {[
                      "Você NÃO precisa pagar antes de receber",
                      "Não existe risco de golpe ou fraude",
                      "O pagamento só é feito quando o produto estiver em suas mãos",
                      "Processo transparente e confiável",
                      "Atendimento preparado para garantir sua tranquilidade",
                      "Você está em boas mãos do início ao fim"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="bg-primary rounded-full p-1 mt-0.5 shrink-0">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-gray-800 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="inline-block bg-primary text-white font-bold px-6 py-3 rounded-xl shadow-lg border border-primary/50 text-sm sm:text-base">
                    PAGAMENTO SOMENTE NA ENTREGA — VOCÊ SÓ PAGA QUANDO RECEBER!
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center justify-center relative"
                >
                  <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
                  <img 
                    src="/images/pngwing.com_1772329742098.png" 
                    alt="Selo de Garantia" 
                    className="w-64 h-auto relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  />
                  <div className="mt-8 flex items-center gap-2 bg-white/80 px-6 py-3 rounded-full border border-gray-100 shadow-sm relative z-10">
                    <ShieldCheck className="w-6 h-6 text-green-500" />
                    <span className="font-bold text-gray-800">Produto aprovado pela ANVISA</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Second Product Image Section */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <motion.img 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  src="/images/Amazolé_2_(Aberto)_(1)_1772329730849.png" 
                  alt="Textura AMAZOLÉ" 
                  className="max-w-md w-full h-auto rounded-3xl pink-glow-strong mb-12"
                />
              </motion.div>
              
              <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
                className="max-w-3xl"
              >
                <h3 className="text-3xl font-bold font-display mb-6">A textura perfeita para sua rotina</h3>
                <p className="text-lg text-gray-600 mb-10">
                  Desenvolvido para ser absorvido rapidamente sem deixar a pele pegajosa. 
                  Sua rotina de autocuidado agora é um momento de prazer e renovação.
                </p>
                <button onClick={handleBuyClick} className="bg-primary hover:bg-primary/90 text-white text-lg font-bold px-10 py-4 rounded-full shadow-[0_10px_30px_-10px_rgba(255,47,146,0.6)] hover:shadow-[0_15px_40px_-10px_rgba(255,47,146,0.8)] hover:-translate-y-1 transition-all duration-300">
                  GARANTIR MEU AMAZOLÉ
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 9. Final Call to Action */}
        <section className="py-32 relative text-center px-4">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10 pointer-events-none" />
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            className="max-w-4xl mx-auto relative z-10 bg-white/60 backdrop-blur-sm p-8 sm:p-12 rounded-[3rem] border border-white shadow-2xl"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-8 font-display text-gray-900 leading-tight">
              Você Merece Se Sentir <span className="text-primary italic">Confiante Novamente</span>
            </h2>
            
            <div className="text-xl sm:text-2xl text-gray-700 space-y-4 mb-12 font-medium">
              <p>Pare de esconder suas axilas ou virilha escura.</p>
              <p>Pare de sofrer com manchas de sol ou acne.</p>
              <p>Resolva tudo com um único produto.</p>
              <p className="text-primary font-bold mt-6 text-2xl sm:text-3xl">
                AMAZOLÉ é o clareador completo que você estava esperando.
              </p>
            </div>

            <button 
              onClick={handleBuyClick}
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white text-xl sm:text-2xl font-bold px-10 py-6 rounded-full shadow-[0_15px_40px_-10px_rgba(255,47,146,0.6)] hover:shadow-[0_20px_50px_-10px_rgba(255,47,146,0.8)] hover:-translate-y-2 transition-all duration-300 animate-pulse-slow"
            >
              COMPRAR AGORA E PAGAR NA ENTREGA
            </button>
          </motion.div>
        </section>

        {/* Newsletter / Lead Capture (Just to fulfill API wiring requirement implicitly) */}
        <section className="py-16 bg-white border-t border-border">
          <div className="max-w-xl mx-auto px-4 text-center">
            <h4 className="text-xl font-bold mb-2 font-display">Deseja receber dicas de beleza exclusivas?</h4>
            <p className="text-muted-foreground mb-6 text-sm">Inscreva-se em nossa newsletter e fique por dentro das novidades.</p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor e-mail" 
                required
                disabled={createLead.isPending}
                className="flex-1 px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={createLead.isPending}
                className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-full font-bold shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {createLead.isPending ? "Cadastrando..." : "Inscrever-se"}
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          <div className="text-2xl font-display font-bold tracking-widest text-white mb-6">
            AMAZOLÉ
          </div>
          <p className="mb-2">AMAZOLÉ © Todos os direitos reservados.</p>
          <p className="mb-2">Produto cosmético. Resultados podem variar de pessoa para pessoa.</p>
          <p className="flex items-center justify-center gap-2 mt-4 text-gray-500">
            <ShieldCheck className="w-4 h-4" /> Produto aprovado pela ANVISA.
          </p>
        </div>
      </footer>
    </div>
  );
}
