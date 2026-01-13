
import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { Menu, X, ArrowRight, Instagram, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-lg border-b border-neutral-100 h-20 shadow-sm' 
            : 'bg-white/10 backdrop-blur-md h-24'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 h-full flex items-center justify-between">
          {/* Left: Logo */}
          <div className="flex-1">
            <motion.a 
              href="#"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex flex-col text-xl md:text-2xl font-serif tracking-widest uppercase font-medium leading-none transition-colors duration-500 ${
                isScrolled ? 'text-neutral-900' : 'text-white'
              }`}
            >
              <span>Marcia</span>
              <span className="ml-1 md:ml-0">Moura</span>
            </motion.a>
          </div>
          
          {/* Center: Navigation Links */}
          <div className="hidden md:flex items-center gap-10">
            {['Projetos', 'Sobre', 'Expertise', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`text-[10px] uppercase tracking-[0.3em] font-medium transition-all duration-500 relative group ${
                  isScrolled ? 'text-neutral-500 hover:text-neutral-900' : 'text-white/80 hover:text-white'
                }`}
              >
                {item}
                <span className={`absolute -bottom-1 left-1/2 w-0 h-[1px] transition-all duration-300 group-hover:w-full group-hover:-translate-x-1/2 ${
                  isScrolled ? 'bg-neutral-900' : 'bg-white'
                }`}></span>
              </a>
            ))}
          </div>

          {/* Right: CTA Button */}
          <div className="flex-1 flex justify-end items-center gap-4">
            <button className={`hidden md:flex items-center gap-2 px-6 py-3 rounded-full text-[10px] font-medium tracking-widest uppercase transition-all hover:scale-105 active:scale-95 shadow-lg ${
              isScrolled 
                ? 'bg-neutral-900 text-white hover:bg-neutral-700 shadow-neutral-200' 
                : 'bg-white/90 text-neutral-900 hover:bg-white shadow-black/20'
            }`}>
              Iniciar Projeto <ArrowRight size={14} />
            </button>

            <button 
              className={`md:hidden p-2 transition-colors duration-500 ${isScrolled ? 'text-neutral-900' : 'text-white'}`} 
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-neutral-900 z-[60] flex flex-col items-center justify-center gap-10 text-4xl font-serif text-white"
          >
            {['Projetos', 'Sobre', 'Expertise', 'Contato'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="hover:italic hover:text-neutral-400 transition-all tracking-wider">
                {item}
              </a>
            ))}
            <button className="mt-8 text-xs uppercase tracking-widest border border-white/20 px-8 py-4 rounded-full bg-white/5 backdrop-blur-md">
              Iniciar Projeto
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-neutral-900">
      {/* Background Image with Parallax-like scale */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Architecture" 
            className="w-full h-full object-cover brightness-[0.7]"
          />
        </motion.div>
        {/* Gradients for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-6 md:px-12 relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          
          {/* Main Title - Left */}
          <div className="md:col-span-7 overflow-hidden text-white">
            <motion.h1 
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-[14vw] md:text-[8vw] font-serif leading-[0.85] tracking-tight"
            >
              Arquitetura <br />
              <span className="italic font-light opacity-80 ml-4 md:ml-16 block md:inline">além da forma.</span>
            </motion.h1>
          </div>

          {/* Subtext and CTA - Right */}
          <div className="md:col-span-5 flex flex-col gap-10 md:pb-6 justify-end items-start md:items-end h-full">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-lg md:text-xl font-light leading-relaxed text-white/80 max-w-sm md:text-right"
            >
              Projetos contemporâneos que unem estética, funcionalidade e identidade única para viver o extraordinário.
            </motion.p>
            
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 1 }}
               className="flex items-center gap-4 bg-white/10 backdrop-blur-lg border border-white/20 p-2 rounded-full pr-8 cursor-pointer hover:bg-white/20 transition-all group"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                  <ArrowRight size={20} />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-white">Conheça nosso portfólio</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        <span className="text-[8px] uppercase tracking-[0.4em] text-white/50">Scroll</span>
      </motion.div>
    </section>
  );
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="sobre" className="py-32 md:py-48 bg-white" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="w-24 h-[2px] bg-neutral-900 mb-12 origin-left"
          />
          
          <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-3xl md:text-5xl font-serif leading-[1.2] text-neutral-900"
          >
            A arquitetura é o equilíbrio entre <span className="italic">arte</span>, técnica e propósito. 
            Cada projeto nasce da escuta, da análise do espaço e da busca por soluções que atravessem o tempo.
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            <p className="text-neutral-500 font-light leading-relaxed text-sm md:text-base tracking-wide text-justify">
              Atuamos no desenvolvimento de projetos residenciais e comerciais,
              sempre com olhar contemporâneo e atenção absoluta aos detalhes.
              Nossa abordagem prioriza materiais naturais, iluminação e a integração fluida entre interior e exterior.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    { name: "Residência Horizonte", loc: "Belo Horizonte", img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop" },
    { name: "Casa Lagoa", loc: "Lagoa Santa", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" },
    { name: "Pavilhão 360", loc: "Nova Lima", img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2067&auto=format&fit=crop" },
    { name: "Loft Industrial", loc: "São Paulo", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2070&auto=format&fit=crop" },
    { name: "Casa Pátio", loc: "Brumadinho", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" },
    { name: "Estúdio N", loc: "Rio de Janeiro", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" }
  ];

  return (
    <section id="projetos" className="py-20 bg-[#faf9f6]">
      <div className="container mx-auto px-6 md:px-12 mb-16 flex justify-between items-end">
        <h2 className="text-4xl md:text-6xl font-serif text-neutral-900">Projetos Recentes</h2>
        <a href="#" className="hidden md:flex items-center gap-2 text-xs uppercase tracking-widest hover:opacity-50 transition-opacity">
          Ver Portfolio Completo <ArrowRight size={14} />
        </a>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-16 gap-x-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden mb-6 relative aspect-[3/4]">
                <img 
                  src={project.img} 
                  alt={project.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-4">
                    <ArrowUpRight size={24} className="text-neutral-900" />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-baseline border-t border-neutral-300 pt-4">
                <h3 className="text-xl font-serif text-neutral-900 group-hover:italic transition-all">{project.name}</h3>
                <span className="text-[10px] uppercase tracking-widest text-neutral-500">{project.loc}</span>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 flex md:hidden justify-center">
          <button className="border border-neutral-300 px-8 py-3 rounded-full uppercase text-xs tracking-widest">
            Ver Todos
          </button>
        </div>
      </div>
    </section>
  );
};

const Profile = () => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full md:w-1/2 relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop" 
                alt="Marcia Moura" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            {/* Decorative Label */}
            <div className="absolute -left-4 top-12 bg-white py-2 px-6 shadow-sm hidden md:block">
              <span className="text-[10px] uppercase tracking-[0.3em] font-medium">Fundadora</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full md:w-1/2 space-y-8"
          >
            <div>
              <h2 className="text-5xl md:text-7xl font-serif text-neutral-900 mb-2">Marcia Moura</h2>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">Arquiteta Urbanista</p>
            </div>
            
            <div className="w-16 h-[1px] bg-neutral-300"></div>

            <p className="text-lg font-light leading-relaxed text-neutral-600">
              Marcia Moura atua com foco em arquitetura contemporânea, desenvolvendo projetos que unem identidade, functionality and estética atemporal.
            </p>
            <p className="text-neutral-500 font-light leading-relaxed">
              Seu trabalho é marcado pelo cuidado com o detalhe, pela leitura precisa do espaço e por soluções arquitetônicas que valorizam a experiência de quem vive o ambiente. Acreditamos que a casa é o palco da vida.
            </p>

            <button className="pt-4 text-xs font-medium uppercase tracking-[0.2em] border-b border-neutral-300 pb-1 hover:border-neutral-900 transition-colors flex items-center gap-2">
              Ver perfil completo <ArrowRight size={12} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Categories = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const categories = [
    "Arquitetura Residencial",
    "Arquitetura Comercial",
    "Design de Interiores",
    "Reformas",
    "Consultoria"
  ];

  return (
    <section id="expertise" className="relative h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y }} className="w-full h-[120%] -mt-[10%]">
          <img 
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop" 
            alt="Background" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 text-white">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif mb-8">Nossa Expertise</h2>
          <p className="text-neutral-300 font-light max-w-md mb-8">
            Desenvolvemos soluções completas, do conceito à entrega das chaves, garantindo coerência estética e excelência técnica.
          </p>
          <button className="bg-white text-neutral-900 px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-medium hover:bg-neutral-200 transition-colors">
            Falar sobre um projeto
          </button>
        </div>

        <div className="flex flex-col justify-center space-y-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex items-center gap-6 cursor-pointer"
            >
              <span className="text-xs font-mono text-neutral-500 group-hover:text-white transition-colors">0{idx+1}</span>
              <h3 className="text-2xl md:text-4xl font-serif font-light text-neutral-400 group-hover:text-white group-hover:translate-x-4 transition-all duration-500">
                {cat}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CaseStudies = () => {
  return (
    <section className="py-32 bg-[#faf9f6]">
      <div className="container mx-auto px-6 md:px-12">
        {/* Case 1 */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="w-full md:w-3/5"
          >
            <img src="https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=2148&auto=format&fit=crop" alt="Case Study 1" className="w-full aspect-video object-cover" />
          </motion.div>
          <div className="w-full md:w-2/5">
            <h3 className="text-3xl font-serif mb-4">Residência Vale dos Cristais</h3>
            <p className="text-neutral-500 font-light leading-relaxed mb-8">
              Um projeto desafiador em terreno acidentado, onde a arquitetura pousa levemente sobre o solo natural. Uso extensivo de madeira certificada e vidro.
            </p>
            <a href="#" className="inline-block border-b border-neutral-900 pb-1 text-xs uppercase tracking-widest">Ver Estudo de Caso</a>
          </div>
        </div>

        {/* Case 2 */}
        <div className="flex flex-col md:flex-row-reverse gap-12 md:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="w-full md:w-3/5"
          >
            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" alt="Case Study 2" className="w-full aspect-video object-cover" />
          </motion.div>
          <div className="w-full md:w-2/5 md:text-right">
            <h3 className="text-3xl font-serif mb-4">Loft Urbano Jardins</h3>
            <p className="text-neutral-500 font-light leading-relaxed mb-8">
              Reforma completa de cobertura triplex. Integração total dos ambientes sociais e criação de um oásis verde no meio da cidade.
            </p>
            <a href="#" className="inline-block border-b border-neutral-900 pb-1 text-xs uppercase tracking-widest">Ver Estudo de Caso</a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contato" className="py-32 bg-white text-center">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-serif mb-8 text-neutral-900">
            Vamos conversar sobre o seu projeto?
          </h2>
          <p className="text-lg text-neutral-500 font-light mb-12">
            Entre em contato e agende uma conversa para entendermos seus sonhos e necessidades.
          </p>
          
          <button className="bg-neutral-900 text-white px-12 py-4 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95 duration-300 shadow-xl">
            Entrar em contato
          </button>

          <div className="mt-20 flex justify-center gap-8 text-neutral-400">
            <a href="#" className="hover:text-neutral-900 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-neutral-900 transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-neutral-900 transition-colors"><Mail size={20} /></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#faf9f6] py-12 border-t border-neutral-200">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-serif uppercase tracking-widest text-neutral-900">Marcia Moura</div>
        <div className="text-[10px] uppercase tracking-widest text-neutral-400">
          © {new Date().getFullYear()} Marcia Moura Arquitetura. Belo Horizonte, MG.
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <main className="antialiased selection:bg-neutral-900 selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Profile />
      <Categories />
      <CaseStudies />
      <Contact />
      <Footer />
    </main>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
