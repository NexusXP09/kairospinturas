import { Link } from "@tanstack/react-router";
import logo from "@/assets/kairos-clean-final.png";

export function KairosLogo() {
  return <Link to="/" hash="topo" className="brand-logo" aria-label="Kairós Pinturas e Texturas — início">
    <img src={logo} width={1000} height={250} alt="Kairós Pinturas & Texturas" className="brand-image" />
  </Link>;
}
