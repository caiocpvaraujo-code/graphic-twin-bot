import { Aba } from "@/home/aba/Kit";

/* Casca das páginas que ainda guardam o conteúdo antigo (currículo e redação).
   Usa a mesma abertura das outras abas e traduz as classes antigas para a ID nova
   pelo escopo .aba-legado, definido em home.css. */

interface PageLayoutProps {
  children: React.ReactNode;
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

const PageLayout = ({ children, title, subtitle }: PageLayoutProps) => (
  <Aba title={title} sub={subtitle ? <p>{subtitle}</p> : undefined}>
    <div className="aba-legado px-5 md:px-12 pb-24 max-w-[1440px]">{children}</div>
  </Aba>
);

export default PageLayout;
