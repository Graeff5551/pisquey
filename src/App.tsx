import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Eye, 
  Glasses, 
  Sun, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  Clock, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { cn } from './lib/utils';

// --- Constants & Types ---

const COLORS = {
  primary: '#E31E24',
  secondary: '#4B0082',
  white: '#FFFFFF',
};

const CONTACT_INFO = {
  address: 'Av. Emancipação, 748 - Loja 02, Tramandaí',
  phone: '(51) 99428-8608',
  whatsapp: 'https://api.whatsapp.com/send?phone=5551994288608',
  instagram: 'https://www.instagram.com/pisqueytramandai',
  facebook: 'https://www.facebook.com/pisqueytramandai',
  maps: 'https://www.google.com/maps/search/?api=1&query=2V66%2BQW+Tramanda%C3%AD',
};

// --- Components ---

const Logo = ({ className, onClick }: { className?: string, onClick?: () => void }) => (
  <div className={cn("flex items-center gap-2 cursor-pointer", className)} onClick={onClick}>
    <img 
      src="https://lh3.googleusercontent.com/d/1dUL7EVFUaJ7Z-TG34peLecfotfZYV8Vi" 
      alt="Ótica Pisquey Logo" 
      className="h-16 w-auto object-contain"
      referrerPolicy="no-referrer"
    />
  </div>
);

const NavLink = ({ href, children, onClick }: { href: string, children: React.ReactNode, onClick?: (e: React.MouseEvent) => void }) => (
  <a 
    href={href} 
    onClick={onClick}
    className="text-gray-600 hover:text-primary font-medium transition-colors duration-200 relative group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
  </a>
);

const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }) => {
  const variants = {
    primary: 'bg-primary text-white hover:bg-red-700 shadow-md hover:shadow-lg',
    secondary: 'bg-secondary text-white hover:opacity-90 shadow-md hover:shadow-lg',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
  };

  return (
    <button 
      className={cn(
        "px-6 py-3 rounded-full font-semibold transition-all duration-300 active:scale-95 flex items-center justify-center gap-2",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

const SectionHeading = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("text-3xl md:text-4xl font-bold mb-4", light ? "text-white" : "text-secondary")}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={cn("max-w-2xl mx-auto", light ? "text-white/80" : "text-gray-600")}
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-20 h-1 bg-primary mx-auto mt-6 rounded-full" />
  </div>
);

const ServiceCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
  >
    <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
      <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
    </div>
    <h3 className="text-xl font-bold mb-3 text-secondary">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </motion.div>
);

const TestimonialCard = ({ name, role, content, rating }: { name: string, role: string, content: string, rating: number }) => (
  <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={cn("w-4 h-4", i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200")} />
      ))}
    </div>
    <p className="text-gray-600 italic mb-6 leading-relaxed">"{content}"</p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-lg">
        {name.charAt(0)}
      </div>
      <div>
        <h4 className="font-bold text-secondary">{name}</h4>
        <p className="text-xs text-gray-400">{role}</p>
      </div>
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      {/* --- Header --- */}
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-white/90 backdrop-blur-md shadow-md py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo className="cursor-pointer" onClick={() => scrollToSection('home')} />
          
            <nav className="hidden md:flex items-center gap-8">
            <NavLink href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
              <span className="px-4 py-1 text-sm border border-transparent rounded-full hover:text-primary transition-all duration-300">
                Início
              </span>
            </NavLink>
            <NavLink href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>Sobre</NavLink>
            <NavLink href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Serviços</NavLink>
            <NavLink href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contato</NavLink>
            <Button 
              variant="primary" 
              className="px-6 py-2 text-sm"
              onClick={() => window.open(CONTACT_INFO.whatsapp, '_blank')}
            >
              Agendar Consulta
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-secondary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-white flex flex-col p-8 pt-24"
          >
            <nav className="flex flex-col gap-6 text-2xl font-bold text-secondary">
              <button onClick={() => scrollToSection('home')} className="text-left hover:text-primary">Início</button>
              <button onClick={() => scrollToSection('about')} className="text-left hover:text-primary">Sobre</button>
              <button onClick={() => scrollToSection('services')} className="text-left hover:text-primary">Serviços</button>
              <button onClick={() => scrollToSection('contact')} className="text-left hover:text-primary">Contato</button>
            </nav>
            <div className="mt-auto flex flex-col gap-4">
              <Button onClick={() => window.open(CONTACT_INFO.whatsapp, '_blank')}>
                <MessageCircle size={20} /> WhatsApp
              </Button>
              <div className="flex justify-center gap-6 text-secondary">
                <a href={CONTACT_INFO.instagram} target="_blank" rel="noreferrer"><Instagram size={24} /></a>
                <a href={CONTACT_INFO.facebook} target="_blank" rel="noreferrer"><Facebook size={24} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Hero Section --- */}
      <section id="home" className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=2000" 
            alt="Optical store interior" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1 rounded-full bg-red-100 text-primary font-bold text-sm uppercase tracking-widest mb-6">
                Saúde Visual com Estilo
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-secondary leading-tight mb-6">
                Veja o mundo com <span className="text-primary">clareza</span> e estilo.
              </h1>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Na Ótica Pisquey Tramandaí, unimos tecnologia de ponta em exames de vista com as armações mais modernas do mercado. Sua visão merece o melhor cuidado.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="px-10 py-4 text-lg"
                  onClick={() => scrollToSection('contact')}
                >
                  Agendar Agora <ChevronRight size={20} />
                </Button>
                <Button 
                  variant="outline" 
                  className="px-10 py-4 text-lg"
                  onClick={() => scrollToSection('services')}
                >
                  Conhecer Serviços
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating elements for visual flair */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] top-[20%] hidden lg:block"
        >
          <div className="p-6 rounded-3xl glass-card flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="font-bold text-secondary">Exames Rápidos</p>
              <p className="text-xs text-gray-500">Tecnologia Digital</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://instagram.fpoa35-1.fna.fbcdn.net/v/t51.82787-15/643579756_17958177822064087_4961540565585694991_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=105&ig_cache_key=Mzg0Mzk3NjA0Njg5OTcyNTA2Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5oZHIuQzMifQ%3D%3D&_nc_ohc=C48J5fRkhE8Q7kNvwHK6pZz&_nc_oc=AdqJNFL16QdKQ2DEjKepZ-pad-C_MbQPXY649X0LBCIk88Q35OGoZ_uy1sZpCq2Kg1Y8xdU76bRGFBxC39NPJhD-&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fpoa35-1.fna&_nc_gid=EUDkSfwG1w4TMZ3cZrvzrw&_nc_ss=7a30f&oh=00_Afw1pRadCDNiwlXXBKdRlBpjhNqgZToLke3beEsDjsRkkQ&oe=69C263EE" 
                  alt="Equipe Ótica Pisquey" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 p-8 rounded-3xl bg-secondary text-white shadow-xl hidden sm:block max-w-[240px]">
                <p className="text-4xl font-bold mb-2">+10</p>
                <p className="text-sm opacity-80 uppercase tracking-wider font-medium">Anos de experiência cuidando da sua visão em Tramandaí.</p>
              </div>
            </motion.div>

            <div>
              <SectionHeading subtitle="Conheça a história e os valores que fazem da Ótica Pisquey a sua melhor escolha em saúde visual.">
                Nossa História
              </SectionHeading>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  A Ótica Pisquey Tramandaí nasceu com o propósito de oferecer mais do que apenas óculos. Nosso objetivo é proporcionar uma experiência completa de cuidado com a saúde visual, aliando profissionalismo técnico a um atendimento acolhedor e personalizado.
                </p>
                <p>
                  Acreditamos que cada cliente é único, e por isso nossa equipe é treinada para entender suas necessidades específicas, seja para encontrar a armação perfeita que combine com seu estilo ou para indicar a lente ideal para o seu dia a dia.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-primary">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="font-bold text-secondary">Qualidade</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-primary">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="font-bold text-secondary">Estilo</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-primary">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="font-bold text-secondary">Confiança</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-primary">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="font-bold text-secondary">Inovação</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Oferecemos soluções completas para a sua visão, desde exames precisos até as melhores opções de lentes e armações.">
            Nossos Serviços
          </SectionHeading>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard 
              icon={Eye}
              title="Exame de Vista"
              description="Realizamos exames computadorizados de alta precisão para garantir a receita exata para sua necessidade."
            />
            <ServiceCard 
              icon={Glasses}
              title="Lentes Multifocais"
              description="Trabalhamos com as melhores marcas de lentes multifocais, garantindo adaptação rápida e conforto visual."
            />
            <ServiceCard 
              icon={Sun}
              title="Óculos de Sol"
              description="Proteção UV total com muito estilo. Temos as marcas mais desejadas com garantia de originalidade."
            />
            <ServiceCard 
              icon={Clock}
              title="Assistência Técnica"
              description="Ajustes, limpeza e pequenos reparos para manter seus óculos sempre em perfeito estado."
            />
          </div>
        </div>
      </section>

      {/* --- Testimonials Section --- */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="A satisfação de nossos clientes é o que nos motiva a buscar sempre o melhor atendimento.">
            O que dizem nossos clientes
          </SectionHeading>

          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Maria Silva"
              role="Cliente há 3 anos"
              content="Atendimento impecável! Fiz meu exame e meus óculos ficaram prontos super rápido. A equipe é muito atenciosa."
              rating={5}
            />
            <TestimonialCard 
              name="João Pedro"
              role="Cliente novo"
              content="Melhor ótica de Tramandaí. Encontrei uma armação que combina perfeitamente com meu rosto e o preço foi justo."
              rating={5}
            />
            <TestimonialCard 
              name="Ana Oliveira"
              role="Cliente fiel"
              content="Sempre compro meus óculos de sol aqui. São originais e têm modelos que não encontro em outro lugar."
              rating={4}
            />
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <SectionHeading subtitle="Estamos prontos para atender você. Entre em contato ou venha nos visitar em nossa loja.">
              Fale Conosco
            </SectionHeading>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary text-lg mb-1">Endereço</h4>
                    <p className="text-gray-600">{CONTACT_INFO.address}</p>
                    <a 
                      href={CONTACT_INFO.maps} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-primary text-sm font-bold hover:underline flex items-center gap-1 mt-1"
                    >
                      Ver no Google Maps <ArrowRight size={14} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary text-lg mb-1">Telefone / WhatsApp</h4>
                    <p className="text-gray-600">{CONTACT_INFO.phone}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-primary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary text-lg mb-1">Horário de Funcionamento</h4>
                    <p className="text-gray-600">Segunda a Sexta: 09:00 - 18:30</p>
                    <p className="text-gray-600">Sábado: 09:00 - 13:00</p>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <Button 
                    className="flex-1"
                    onClick={() => window.open(CONTACT_INFO.whatsapp, '_blank')}
                  >
                    <MessageCircle size={20} /> WhatsApp
                  </Button>
                  <div className="flex gap-4">
                    <a 
                      href={CONTACT_INFO.instagram} 
                      target="_blank" 
                      rel="noreferrer"
                      className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all"
                    >
                      <Instagram size={20} />
                    </a>
                    <a 
                      href={CONTACT_INFO.facebook} 
                      target="_blank" 
                      rel="noreferrer"
                      className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all"
                    >
                      <Facebook size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <Logo className="mb-6" />
              <p className="text-white/60 max-w-sm leading-relaxed">
                Sua ótica de confiança em Tramandaí. Qualidade, estilo e cuidado com a sua saúde visual em um só lugar.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
              <ul className="space-y-4 text-white/60">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-white transition-colors">Início</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">Sobre Nós</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Serviços</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contato</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Redes Sociais</h4>
              <div className="flex gap-4">
                <a href={CONTACT_INFO.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram size={20} />
                </a>
                <a href={CONTACT_INFO.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-white/10 text-center text-white/40 text-sm">
            <p>© {new Date().getFullYear()} Ótica Pisquey Tramandaí. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.open(CONTACT_INFO.whatsapp, '_blank')}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-green-500 text-white shadow-2xl flex items-center justify-center hover:bg-green-600 transition-colors"
      >
        <MessageCircle size={32} />
      </motion.button>

      {/* Vercel Speed Insights */}
      <SpeedInsights />
    </div>
  );
}
