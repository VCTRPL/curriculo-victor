import { textos } from '../data/content.js';

export default function Header({ idioma, setIdioma }) {
  const t = textos[idioma];

  return (
    <header className="header">
      <div className="container header-conteudo">
        <a href="#sobre" className="logo">
          Victor Reis
        </a>

        <nav className="menu">
          <a href="#sobre">{t.menu.sobre}</a>
          <a href="#projetos">{t.menu.projetos}</a>
          <a href="#experiencias">{t.menu.experiencias}</a>
          <a href="#contato">{t.menu.contato}</a>
        </nav>

        <button className="botao-idioma" onClick={() => setIdioma(idioma === 'pt' ? 'en' : 'pt')}>
          {idioma === 'pt' ? 'EN' : 'PT'}
        </button>
      </div>
    </header>
  );
}
