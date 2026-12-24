import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { CONSENT_KEY, makeConsent, parseConsent } from "@/lib/cookie-consent";

export function openCookiePreferences() { window.dispatchEvent(new Event("kairos-cookie-preferences")); }

export function CookiePreferences() {
  const [banner, setBanner] = useState(false);
  const [open, setOpen] = useState(false);
  const [statistics, setStatistics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    try {
      const saved = parseConsent(localStorage.getItem(CONSENT_KEY));
      setBanner(!saved);
      setStatistics(saved?.statistics ?? false);
      setMarketing(saved?.marketing ?? false);
    } catch { setBanner(true); }
    const show = () => setOpen(true);
    window.addEventListener("kairos-cookie-preferences", show);
    return () => window.removeEventListener("kairos-cookie-preferences", show);
  }, []);
  const save = (stats: boolean, ads: boolean) => {
    setStatistics(stats); setMarketing(ads);
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(makeConsent(stats, ads)));
      setBanner(false); setOpen(false); setError("");
      window.dispatchEvent(new CustomEvent("kairos-consent-change", { detail: makeConsent(stats, ads) }));
    } catch { setError("Não foi possível guardar sua escolha neste navegador. Os cookies opcionais permanecem desativados."); }
  };
  return <>
    {banner && <aside className="cookie-banner" aria-label="Cookies neste site"><h2>Cookies neste site</h2><p>Usamos armazenamento necessário para lembrar sua escolha. Cookies de estatísticas e marketing dependem da sua autorização. <Link to="/privacidade">Política de Privacidade</Link></p><div className="cookie-actions"><Button variant="brand" onClick={() => save(true, true)}>Aceitar</Button><Button variant="outline" onClick={() => save(false, false)}>Recusar</Button><Button variant="outline" onClick={() => setOpen(true)}>Preferências</Button></div>{error && <p role="alert">{error}</p>}</aside>}
    <Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogTitle>Preferências de cookies</DialogTitle><DialogDescription>Você decide quais categorias autorizar. Sua escolha pode ser alterada a qualquer momento.</DialogDescription><div className="cookie-option"><div><b>Necessários</b><p>Guardam suas preferências de privacidade.</p></div><Switch checked disabled aria-label="Cookies necessários, sempre ativos" /></div><div className="cookie-option"><div><label htmlFor="cookie-statistics">Estatísticas</label><p>Permitem medir visitas e melhorar o site, quando implementados.</p></div><Switch id="cookie-statistics" checked={statistics} onCheckedChange={setStatistics}/></div><div className="cookie-option"><div><label htmlFor="cookie-marketing">Marketing</label><p>Permitem personalizar campanhas, quando implementados.</p></div><Switch id="cookie-marketing" checked={marketing} onCheckedChange={setMarketing}/></div><p className="text-xs text-muted-foreground">Nenhuma ferramenta de estatísticas ou marketing está ativa neste site.</p>{error && <p role="alert">{error}</p>}<Button variant="brand" onClick={() => save(statistics, marketing)}>Salvar preferências</Button><Link to="/privacidade" className="text-sm underline">Política de Privacidade</Link></DialogContent></Dialog>
  </>;
}