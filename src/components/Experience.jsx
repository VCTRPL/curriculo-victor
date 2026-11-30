import { experiencias, textos } from '../data/content.js';

export default function Experience({ idioma }) {
  const t = textos[idioma];

  return (
    <section id="experiencias" className="secao">
      <div className="container">
        <h2>{t.menu.experiencias}</h2>

        {experiencias.map((e) => (
          <article className="card experiencia" key={e.local}>
            <h3>{e.local}</h3>
            <p className="cargo">{e.cargo[idioma]}</p>
            <p className="periodo">{e.periodo[idioma]}</p>
            <p>{e.descricao[idioma]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
