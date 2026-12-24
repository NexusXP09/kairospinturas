import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowLeft, Menu, X, MessageCircle, Sparkles, Layers, Users, Clock, ClipboardList, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { KairosLogo } from "@/components/kairos-logo";
import livingRoom from "@/assets/living-room.jpg";
import facade from "@/assets/facade.jpg";
import texture from "@/assets/texture.jpg";
import interior from "@/assets/interior.jpg";
import residential from "@/assets/residential.jpg";
import commercial from "@/assets/commercial.jpg";
import waterproofing from "@/assets/waterproofing.jpg";
import corridor from "@/assets/corridor.jpg";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Kairós Pinturas e Texturas | Pintura residencial e acabamentos" },
    { name: "description", content: "Pintura interna e externa, fachadas, texturas e acabamentos especiais. Serviços para casas e espaços comerciais." },
    { property: "og:title", content: "Kairós Pinturas e Texturas" },
    { property: "og:description", content: "Pintura residencial, comercial, fachadas e texturas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const services = [
  { id: "residencial", title: "Pintura residencial", image: residential, description: "Pintura de casas e apartamentos, incluindo paredes e tetos.", details: ["Preparação de paredes e tetos.", "Proteção de pisos, móveis e áreas de circulação.", "Escolha de tintas e cores para cada ambiente."], types: "Casas · Apartamentos" },
  { id: "comercial", title: "Pintura comercial", image: commercial, description: "Pintura para lojas, escritórios e ambientes de trabalho.", details: ["Avaliação das necessidades do espaço comercial.", "Planejamento da execução conforme a rotina do local.", "Acabamentos adequados ao uso de cada superfície."], types: "Lojas · Escritórios" },
  { id: "fachadas", title: "Pintura de fachada", image: facade, description: "Preparação e pintura de fachadas, muros e áreas externas.", details: ["Avaliação das superfícies e preparação antes da pintura.", "Tratamento de fissuras e mofo conforme as condições do imóvel.", "Tintas indicadas para a exposição ao sol e à chuva."], types: "Fachadas · Muros · Áreas externas" },
  { id: "interiores", title: "Acabamento interno", image: interior, description: "Preparação e pintura de paredes e tetos em ambientes internos.", details: ["Pintura de salas, quartos, cozinhas e corredores.", "Proteção dos móveis e pisos antes do serviço.", "Preparação das paredes, aplicação e limpeza final."], types: "Casas · Apartamentos · Ambientes internos" },
  { id: "impermeabilizacao", title: "Impermeabilização", image: waterproofing, description: "Aplicação de produtos para impermeabilização de lajes, paredes e áreas expostas.", details: ["Avaliação do local e das condições de umidade.", "Preparação da superfície para receber o sistema indicado.", "Aplicação de produtos adequados à área e à exposição."], types: "Lajes · Paredes · Áreas expostas" },
  { id: "texturas", title: "Texturas", image: texture, description: "Aplicação de texturas e efeitos decorativos em paredes internas e externas.", details: ["Texturas grafiato, rústica, projetada e desenhada.", "Efeito cimento queimado, marmorato e stucco.", "Escolha de cores e acabamentos conforme o ambiente."], types: "Grafiato · Cimento queimado · Marmorato" },
];

const gallery = [
  { image: residential, title: "Fachada residencial" }, { image: livingRoom, title: "Sala de estar" }, { image: texture, title: "Textura de parede" },
  { image: corridor, title: "Corredor interno" }, { image: commercial, title: "Espaço comercial" }, { image: facade, title: "Pintura externa" },
  { image: interior, title: "Pintura interna" }, { image: waterproofing, title: "Impermeabilização de superfície" }, { image: livingRoom, title: "Acabamento de sala" },
];
const benefits = [
  { icon: Sparkles, title: "Acabamento profissional", text: "Preparação das superfícies, cobertura uniforme e acabamento das bordas." },
  { icon: Layers, title: "Materiais de qualidade", text: "Tintas e massas indicadas para cada superfície e para o uso de cada ambiente." },
  { icon: Users, title: "Profissionais especializados", text: "Cuidado na pintura lisa, nas texturas e nos efeitos decorativos." },
  { icon: Clock, title: "Compromisso com prazos", text: "Etapas e cronograma alinhados com você antes de começar." },
  { icon: ClipboardList, title: "Orçamento personalizado", text: "Uma proposta pensada para a área e as necessidades do seu imóvel." },
  { icon: ShieldCheck, title: "Cuidado com seu espaço", text: "Proteção, organização e limpeza do preparo à entrega." },
];
const steps = [
  ["Solicitação do orçamento", "Você compartilha fotos, medidas e o que deseja renovar."],
  ["Avaliação do ambiente", "Avaliamos as superfícies e as necessidades do imóvel."],
  ["Cores e acabamentos", "Alinhamos tons, texturas e produtos para o seu espaço."],
  ["Execução do serviço", "Proteção, preparo e aplicação conforme o combinado."],
  ["Entrega do projeto", "Conferência do acabamento e limpeza final do local."],
];
const reviews = ["O cuidado com a proteção dos móveis e o acabamento das paredes fez toda a diferença.", "A textura da fachada trouxe uma nova personalidade para a casa.", "Atendimento atencioso e uma proposta pensada para o que o nosso espaço precisava."];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof services)[number] | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [allServicesOpen, setAllServicesOpen] = useState(false);
  const [photo, setPhoto] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const root = document.getElementById("topo");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const cards = root.querySelectorAll<HTMLElement>(".service-card,.gallery-item,.benefit-card,.process-grid li,.review-card");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("card-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    root.classList.add("card-motion-ready");
    cards.forEach(card => {
      const index = Array.from(card.parentElement?.children ?? []).indexOf(card);
      card.style.transitionDelay = `${(index % 3) * 100}ms`;
      observer.observe(card);
    });
    return () => {
      observer.disconnect();
      root.classList.remove("card-motion-ready");
      cards.forEach(card => { card.classList.remove("card-revealed"); card.style.removeProperty("transition-delay"); });
    };
  }, []);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <div id="topo">
    <div className={`sticky-header home-header ${scrolled || menuOpen ? "is-scrolled" : ""}`}><header className="site-header site-wrap">
      <KairosLogo />
      <nav aria-label="Navegação principal" className={`site-nav ${menuOpen ? "is-open" : ""}`}>
        <a href="#servicos" onClick={closeMenu}>Serviços</a><a href="#projetos" onClick={closeMenu}>Galeria</a><a href="#como-funciona" onClick={closeMenu}>Como funciona</a><a href="#contato" onClick={closeMenu}>Contato</a>
      </nav>
      <div className="header-actions"><Button variant="ink" className="px-5 h-10 text-xs" onClick={() => setContactOpen(true)}>Orçamento <ArrowRight /></Button><Button variant="ghost" size="icon" className="mobile-toggle" aria-expanded={menuOpen} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
    </header></div>
    <main>
      <section className="hero-grid site-wrap" aria-labelledby="hero-title">
        <div>
          <h1 id="hero-title" className="hero-title"><span>Pintura que</span> <span className="text-accent">transforma.</span> <span>Acabamento que</span> <span className="text-accent">impressiona.</span></h1>
          <p className="hero-copy">Pintura residencial e comercial, fachadas, texturas e acabamentos especiais. Qualidade e cuidado em cada detalhe para transformar seus ambientes.</p>
          <div className="hero-buttons"><Button variant="brand" className="h-12 px-6 text-xs" onClick={() => setContactOpen(true)}>Solicitar orçamento <ArrowRight /></Button><Button variant="paper" className="h-12 px-6 text-xs" asChild><a href="#servicos">Conhecer serviços</a></Button></div>
        </div>
        <figure className="hero-photo"><img src={livingRoom} alt="Sala iluminada com parede em tom terracota e acabamento fosco" width={1200} height={912} fetchPriority="high"/></figure>
      </section>
      <section id="servicos" className="services-section site-wrap" aria-labelledby="services-title">
        <div className="section-heading"><div><h2 id="services-title">Serviços</h2></div><Button variant="editorial" className="text-xs" onClick={() => setAllServicesOpen(true)}>Todos os serviços <ArrowRight /></Button></div>
        <div className="service-grid">{services.map(service => <article id={service.id} className="service-card" key={service.id}><img className="service-image" src={service.image} alt={`${service.title}`} loading="lazy" width={944} height={704}/><h3 className="service-title">{service.title}</h3><p>{service.description}</p><Button variant="editorial" className="text-xs" onClick={() => setSelected(service)} aria-label={`Saiba mais sobre ${service.title.toLowerCase()}`}>Conhecer acabamento <ArrowRight /></Button></article>)}</div>
      </section>
      <section id="projetos" className="content-section site-wrap" aria-labelledby="gallery-title"><div className="section-heading"><div><h2 id="gallery-title">Galeria</h2></div></div><div className="photo-grid">{gallery.map((item, i) => <Button key={item.title} variant="ghost" className={`gallery-item gallery-item-${i + 1}`} onClick={() => setPhoto(i)} aria-label={`Ampliar foto: ${item.title}`}><img src={item.image} alt={`${item.title}`} width={1024} height={1024} loading="lazy"/></Button>)}</div></section>
      <section id="porque-kairos" className="benefits-band"><div className="site-wrap content-section"><div className="section-heading"><div><h2>Por que contratar a Kairós</h2></div></div><div className="benefits-grid">{benefits.map((item, i) => <article key={item.title} className={`benefit-card ${i === 0 ? "benefit-featured" : ""}`}><div className="benefit-top"><item.icon/></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
      <section id="como-funciona" className="content-section site-wrap"><div className="section-heading"><div><h2>Como funciona</h2></div></div><ol className="process-grid">{steps.map(([title, text], i) => <li key={title}><span className="step-number">{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section id="avaliacoes" className="reviews-band"><div className="content-section site-wrap"><div className="section-heading"><div><h2>O que clientes dizem</h2></div></div><p className="section-summary">Depoimentos demonstrativos. Avaliações reais serão adicionadas em breve.</p><div className="reviews-grid">{reviews.map((review, i) => <article className="review-card" key={review}><div className="review-stars" aria-label="Avaliação demonstrativa de cinco estrelas">{Array.from({length:5}, (_, s) => <Star key={s}/>)}</div><blockquote>“{review}”</blockquote><b>Cliente exemplo {i + 1}</b><small>Depoimento fictício · apenas ilustrativo</small></article>)}</div></div></section>
      <section id="contato" className="quote-band" aria-labelledby="contact-title"><div className="site-wrap"><h2 id="contact-title">Solicite um orçamento</h2><p>Informe o serviço desejado e as medidas aproximadas do imóvel para solicitar um orçamento.</p><Button variant="paper" className="h-12 px-7" onClick={() => setContactOpen(true)}><MessageCircle/> Solicitar meu orçamento <ArrowRight/></Button></div></section>
    </main>
    <SiteFooter onContact={() => setContactOpen(true)}/>
    <Dialog open={photo !== null} onOpenChange={open => { if (!open) setPhoto(null); }}><DialogContent className="lightbox">{photo !== null && <><DialogTitle>{gallery[photo]?.title}</DialogTitle><DialogDescription className="sr-only">Visualização ampliada da foto. Use os botões para navegar pela galeria.</DialogDescription><img className="lightbox-image" src={gallery[photo]?.image} alt={gallery[photo]?.title}/><div className="lightbox-controls"><Button variant="outline" size="icon" aria-label="Foto anterior" onClick={() => setPhoto((photo + gallery.length - 1) % gallery.length)}><ArrowLeft/></Button><span>{photo + 1} / {gallery.length}</span><Button variant="outline" size="icon" aria-label="Próxima foto" onClick={() => setPhoto((photo + 1) % gallery.length)}><ArrowRight/></Button></div></>}</DialogContent></Dialog>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent>{selected && <><DialogTitle>{selected.title}</DialogTitle><img src={selected.image} alt={selected.title} width={944} height={704} className="detail-image"/><DialogDescription>{selected.description}</DialogDescription><ul className="detail-list">{selected.details.map(detail => <li key={detail}>{detail}</li>)}</ul><Button variant="brand" onClick={() => {setSelected(null);setContactOpen(true);}}>Solicitar orçamento <ArrowRight /></Button></>}</DialogContent></Dialog>
    <Dialog open={allServicesOpen} onOpenChange={setAllServicesOpen}><DialogContent><DialogTitle>Serviços para o seu imóvel</DialogTitle><DialogDescription>Pintura, preparo e acabamentos para dentro e fora de casa.</DialogDescription><ul className="detail-list">{services.map(service => <li key={service.id}>{service.title}</li>)}</ul><Button variant="brand" onClick={() => {setAllServicesOpen(false);setContactOpen(true);}}>Solicitar orçamento <ArrowRight /></Button></DialogContent></Dialog>
    <Dialog open={contactOpen} onOpenChange={setContactOpen}><DialogContent><DialogTitle>Solicitar orçamento</DialogTitle><DialogDescription>O contato de atendimento da Kairós estará disponível em breve.</DialogDescription><p className="text-sm leading-relaxed text-muted-foreground">Para uma proposta personalizada, tenha em mãos fotos do imóvel, medidas aproximadas e o tipo de pintura ou textura que você deseja.</p></DialogContent></Dialog>
  </div>;
}
