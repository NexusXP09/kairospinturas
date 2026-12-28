import nexusLogo from "@/assets/nexus-xp.png";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { KairosLogo } from "@/components/kairos-logo";
import { openCookiePreferences } from "@/components/cookie-preferences";

export function SiteFooter() {
  return <footer className="full-footer"><div className="site-wrap"><div className="footer-grid"><div><KairosLogo/><p>Pintura residencial e comercial, fachadas e texturas.</p></div><nav aria-label="Links rápidos"><h3>Links rápidos</h3><Link to="/" hash="projetos">Galeria</Link><Link to="/" hash="porque-kairos">Por que a Kairós</Link><Link to="/" hash="como-funciona">Como funciona</Link><Link to="/" hash="avaliacoes">Avaliações</Link></nav><nav aria-label="Serviços no rodapé"><h3>Serviços</h3><Link to="/" hash="residencial">Pintura residencial</Link><Link to="/" hash="comercial">Pintura comercial</Link><Link to="/" hash="fachadas">Fachadas</Link><Link to="/" hash="interiores">Acabamento interno</Link><Link to="/" hash="impermeabilizacao">Impermeabilização</Link><Link to="/" hash="texturas">Texturas</Link></nav><div className="footer-contact"><h3>Links relacionados</h3><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Solicitar orçamento</a><Link to="/privacidade">Política de Privacidade</Link><Button variant="editorial" onClick={openCookiePreferences}>Preferências de cookies</Button></div></div><div className="footer-bottom"><p>© 2027 Kairós Pinturas e Texturas</p><div className="footer-credit"><span>Desenvolvido por:</span><a href="https://www.nexusxp.com.br" target="_blank" rel="noopener noreferrer"><img src={nexusLogo} alt="Nexus XP"/></a></div></div></div></footer>;
}