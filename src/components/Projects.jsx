import { projetos, textos } from '../data/content.js';

export default function Projects({ idioma }) {
  const t = textos[idioma];

  return (
    <section id="projetos" className="secao secao-cinza">
      <div className="container">
        <h2>{t.menu.projetos}</h2>
        <p className="descricao-secao">{t.projetosSub}</p>

        {/* Linha do tempo: cada <li> é um projeto */}
        <ol className="linha-do-tempo">
          {projetos.map((p) => (
            <li key={p.nome}>
              <span className="data">{p.data}</span>

              <article className="card projeto">
                {p.imagem ? (
                  <img src={p.imagem} alt={`Tela do projeto ${p.nome}`} loading="lazy" />
                ) : (
                  <div className="sem-imagem">{t.semImagem}</div>
                )}

                <div className="projeto-texto">
                  <h3>{p.nome}</h3>
                  <p>{p.descricao[idioma]}</p>

                  <ul className="tags">
                    {p.tecnologias.map((tec) => (
                      <li key={tec}>{tec}</li>
                    ))}
                  </ul>

                  <div className="links">
                    <a href={p.repositorio} target="_blank" rel="noreferrer">
                      {t.repositorio}
                    </a>
                    {p.site && (
                      <a href={p.site} target="_blank" rel="noreferrer">
                        {t.verSite}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
