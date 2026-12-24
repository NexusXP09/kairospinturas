import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import { KairosLogo } from "@/components/kairos-logo";
import { openCookiePreferences } from "@/components/cookie-preferences";

export const Route = createFileRoute("/privacidade")({
  head: () => ({ meta: [
    { title: "Política de Privacidade | Kairós Pinturas e Texturas" },
    { name: "description", content: "Saiba como a Kairós trata dados pessoais, suas escolhas de cookies e seus direitos previstos na LGPD." },
    { property: "og:title", content: "Privacidade e cookies — Kairós" },
    { property: "og:description", content: "Coleta e uso de dados, armazenamento, preferências de cookies e direitos de privacidade." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <><div className="sticky-header"><header className="site-header site-wrap"><KairosLogo/><Button variant="editorial" asChild><Link to="/"><ArrowLeft/> Voltar ao site</Link></Button></header></div><main className="privacy-page site-wrap"><span className="section-index">KAIRÓS / PRIVACIDADE</span><h1>Política de Privacidade</h1><p>Última atualização: 7 de outubro de 2026.</p><p>Esta política explica como a Kairós Pinturas e Texturas trata os dados pessoais de quem visita este site ou solicita um orçamento, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).</p>
    <h2>1. Quem somos</h2><p>A Kairós Pinturas e Texturas é a controladora dos dados tratados em seu atendimento. O CNPJ e o canal de contato específico para solicitações de privacidade ainda serão informados pelo responsável pela empresa.</p>
    <h2>2. Dados que podemos coletar</h2><ul><li>Dados enviados ao solicitar orçamento, quando o atendimento estiver disponível: nome, telefone, endereço do imóvel, fotos e descrição do serviço.</li><li>Dados técnicos necessários à navegação e à segurança, como endereço IP, dispositivo e navegador, que podem ser processados pelos prestadores de hospedagem.</li><li>Sua escolha de cookies, guardada no navegador.</li></ul><p>No momento, o site não possui formulário de orçamento nem ferramenta ativa de estatísticas ou marketing.</p>
    <h2>3. Como usamos seus dados</h2><ul><li>Responder contatos e preparar propostas solicitadas por você.</li><li>Agendar visitas e executar os serviços contratados.</li><li>Melhorar o site e medir seu desempenho, caso ferramentas de estatísticas sejam adicionadas e você autorize seu uso.</li><li>Cumprir obrigações legais e fiscais.</li></ul><p>O tratamento pode se apoiar em procedimentos preliminares e execução de contrato, obrigações legais e, para tecnologias opcionais, no seu consentimento.</p>
    <h2>4. Cookies e armazenamento no navegador</h2><p>Cookies e tecnologias semelhantes guardam informações no navegador. Este site usa armazenamento local para lembrar suas preferências.</p><ul><li><b>Necessários:</b> mantêm o site funcionando e lembram sua escolha. Sempre ativos.</li><li><b>Estatísticas:</b> podem ajudar a entender visitas e uso do site. Dependem de consentimento.</li><li><b>Marketing:</b> podem medir anúncios e campanhas. Dependem de consentimento.</li></ul><p>Nenhuma ferramenta de estatísticas ou marketing está ativa atualmente. Aceitar essas categorias apenas registra sua escolha; não instala ferramentas de rastreamento.</p><Button variant="outline" onClick={openCookiePreferences}>Alterar preferências de cookies</Button><p>Você pode recusar as categorias opcionais, alterar sua escolha no rodapé ou apagar o armazenamento nas configurações do navegador.</p>
    <h2>5. Tecnologias de terceiros</h2><p>O site carrega fontes do Google Fonts, o que pode transmitir seu endereço IP ao Google. A hospedagem também pode tratar dados técnicos para entregar as páginas e protegê-las. Se links para WhatsApp ou redes sociais forem disponibilizados, ao acessá-los você estará sujeito às políticas desses serviços, como as da Meta. Esses fornecedores podem tratar dados fora do Brasil, conforme suas políticas e as garantias legais aplicáveis.</p>
    <h2>6. Armazenamento e segurança</h2><p>Os dados de atendimento devem ser mantidos apenas pelo tempo necessário às finalidades descritas ou para cumprir obrigações legais. Medidas técnicas e organizacionais razoáveis devem ser adotadas contra acesso não autorizado, perda ou alteração. Suas preferências ficam neste navegador até que você as altere ou apague o armazenamento.</p>
    <h2>7. Compartilhamento</h2><p>Não vendemos dados pessoais. Dados podem ser compartilhados com prestadores que apoiam a operação, como hospedagem, comunicação e contabilidade, e com autoridades quando exigido por lei.</p>
    <h2>8. Seus direitos pela LGPD</h2><ul><li>Confirmar o tratamento e acessar seus dados.</li><li>Corrigir dados incompletos, incorretos ou desatualizados.</li><li>Solicitar anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade.</li><li>Solicitar portabilidade, conforme a regulamentação aplicável.</li><li>Receber informações sobre compartilhamento.</li><li>Revogar o consentimento e solicitar eliminação dos dados tratados com base nele, observadas as exceções legais.</li><li>Obter informações sobre a possibilidade de não consentir e suas consequências.</li></ul>
    <h2>9. Como entrar em contato</h2><p>O canal de atendimento e de solicitações de privacidade estará disponível em breve. Não há e-mail ou telefone de exemplo publicado. Quando disponibilizado, informe seu nome e a solicitação desejada, como acesso, correção ou exclusão. Enquanto isso, você pode alterar ou retirar a autorização de cookies opcionais diretamente neste site.</p>
    <h2>10. Alterações nesta política</h2><p>Este texto pode ser atualizado para refletir mudanças no site ou na legislação. A data da última atualização fica no início da página.</p>
  </main><SiteFooter/></>;
}